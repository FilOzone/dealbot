import { CarWriter } from "@ipld/car";
import type { ConfigService } from "@nestjs/config";
import { CID } from "multiformats/cid";
import * as raw from "multiformats/codecs/raw";
import { sha256 } from "multiformats/hashes/sha2";
import { describe, expect, it } from "vitest";
import type { IConfig } from "../config/index.js";
import { CarParseStatus } from "../database/types.js";
import type { HttpClientService } from "../http-client/http-client.service.js";
import type { IpniVerificationService } from "../ipni/ipni-verification.service.js";
import type { StorageProviderRepository } from "../providers/repositories/storage-provider.repository.js";
import { PieceValidationService } from "./piece-validation.service.js";
import type { SampledBlock } from "./types.js";

const SAMPLE_COUNT = 5;

async function buildCar(contents: string[]): Promise<{ carBytes: Buffer; cids: string[] }> {
  const blocks = await Promise.all(
    contents.map(async (content) => {
      const bytes = new TextEncoder().encode(content);
      return { cid: CID.createV1(raw.code, await sha256.digest(bytes)), bytes };
    }),
  );
  const { writer, out } = CarWriter.create([blocks[0].cid]);
  const collected = (async () => {
    const chunks: Uint8Array[] = [];
    for await (const chunk of out) {
      chunks.push(chunk);
    }
    return Buffer.concat(chunks);
  })();
  for (const block of blocks) {
    await writer.put(block);
  }
  await writer.close();
  return { carBytes: await collected, cids: blocks.map(({ cid }) => cid.toString()) };
}

describe("PieceValidationService", () => {
  const service = new PieceValidationService(
    { get: () => ({ sampledBlockSampleCount: SAMPLE_COUNT }) } as unknown as ConfigService<IConfig, true>,
    {} as HttpClientService,
    {} as StorageProviderRepository,
    {} as IpniVerificationService,
  );

  async function parseBlocks(carBytes: Buffer): Promise<SampledBlock[]> {
    const outcome = await service.parseCar(carBytes);
    if (outcome.status !== CarParseStatus.SUCCESS) {
      throw new Error(`Expected the CAR to parse, got ${outcome.status}`);
    }
    return outcome.sampledBlocks;
  }

  describe("parseCar", () => {
    it("returns the blocks of a valid CAR", async () => {
      const { carBytes, cids } = await buildCar(["one", "two", "three"]);

      const blocks = await parseBlocks(carBytes);

      const contents = new Map(blocks.map(({ cid, bytes }) => [cid.toString(), new TextDecoder().decode(bytes)]));
      expect(contents).toEqual(
        new Map([
          [cids[0], "one"],
          [cids[1], "two"],
          [cids[2], "three"],
        ]),
      );
    });

    it("reads blocks from the piece buffer without copying it", async () => {
      const { carBytes } = await buildCar(["one", "two", "three"]);

      const blocks = await parseBlocks(carBytes);

      expect(blocks).toHaveLength(3);
      for (const { bytes } of blocks) {
        expect(bytes.buffer).toBe(carBytes.buffer);
      }
    });

    it("reports bytes that are not a CAR as not parseable", async () => {
      const outcome = await service.parseCar(Buffer.from("not a car"));

      expect(outcome.status).toBe(CarParseStatus.FAILURE_NOT_PARSEABLE);
    });
  });
});
