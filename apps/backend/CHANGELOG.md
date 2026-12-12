# Changelog

## [1.15.3](https://github.com/FilOzone/dealbot/compare/backend-v1.15.2...backend-v1.15.3) (2026-12-12)


### Miscellaneous

* **deps:** bump the npm-dependencies group across 1 directory with 26 updates ([#803](https://github.com/FilOzone/dealbot/issues/803)) ([53f6808](https://github.com/FilOzone/dealbot/commit/53f68080368ee36b843f56abc55a762bd4724a9b))
* **jobs:** pin clock outside maintenance window ([#801](https://github.com/FilOzone/dealbot/issues/801)) ([1780276](https://github.com/FilOzone/dealbot/commit/178027614b66d06644498c202d568ec1e4865a64))

## [1.15.2](https://github.com/FilOzone/dealbot/compare/backend-v1.15.1...backend-v1.15.2) (2026-12-11)


### Bug Fixes

* **deps:** upgrade storage checks to Synapse SDK 3.1.0 ([#784](https://github.com/FilOzone/dealbot/issues/784)) ([92e802b](https://github.com/FilOzone/dealbot/commit/92e802bda2fe888edaf7ccfcddc94f2c8085916e))

## [1.15.1](https://github.com/FilOzone/dealbot/compare/backend-v1.15.0...backend-v1.15.1) (2026-12-11)


### Bug Fixes

* **deps:** update Axios to pick up patched follow-redirects ([#781](https://github.com/FilOzone/dealbot/issues/781)) ([002a842](https://github.com/FilOzone/dealbot/commit/002a842a0dee6ce8ae483b2a4661f860bb49bbcd))
* **retrieval:** skip deals completed in the last 10 minutes ([#795](https://github.com/FilOzone/dealbot/issues/795)) ([215bc68](https://github.com/FilOzone/dealbot/commit/215bc68f79dbd1dbaa3a910f9ff1ee379e4dc017))


### Miscellaneous

* **deps:** update Nest Axios adapter to 12.0.2 ([#742](https://github.com/FilOzone/dealbot/issues/742)) ([84dff40](https://github.com/FilOzone/dealbot/commit/84dff4029d37d810234d815141fbddced3a8169c))
* **deps:** update nestjs-pino to 5.3.2 ([#744](https://github.com/FilOzone/dealbot/issues/744)) ([270afcf](https://github.com/FilOzone/dealbot/commit/270afcfd2b793a37d2e35cbc9f717798aad12434))

## [1.15.0](https://github.com/FilOzone/dealbot/compare/backend-v1.14.2...backend-v1.15.0) (2026-12-01)


### Features

* **jobs:** add OOM memory sampler ([#766](https://github.com/FilOzone/dealbot/issues/766)) ([a6f43c0](https://github.com/FilOzone/dealbot/commit/a6f43c07328ce120301350ffc185aac59bfc3473))


### Miscellaneous

* **deps:** upgrade to synapse-sdk 2 stack ([#737](https://github.com/FilOzone/dealbot/issues/737)) ([5d4246c](https://github.com/FilOzone/dealbot/commit/5d4246cba2a98e8be47110fe61d6ded4e793a38b))
* OOM memory sampler ([#766](https://github.com/FilOzone/dealbot/issues/766)) ([#772](https://github.com/FilOzone/dealbot/issues/772)) ([1a2c83a](https://github.com/FilOzone/dealbot/commit/1a2c83a709961fdb7f73e91275b871fa77976d2e))

## [1.14.2](https://github.com/FilOzone/dealbot/compare/backend-v1.14.1...backend-v1.14.2) (2026-11-09)


### Bug Fixes

* decode sweep send reverts and confirm deletes before skipping cleanup ([#738](https://github.com/FilOzone/dealbot/issues/738)) ([ccd31e6](https://github.com/FilOzone/dealbot/commit/ccd31e650822da8683761c9cc354fe20d7792c5d))
* **http:** follow streaming redirects and handle body aborts ([#760](https://github.com/FilOzone/dealbot/issues/760)) ([8a42f79](https://github.com/FilOzone/dealbot/commit/8a42f79f0365f0451dbfd327ae00d3ccd32f63e8))
* **sampled:** cap any-bucket piece size ([#762](https://github.com/FilOzone/dealbot/issues/762)) ([41290ca](https://github.com/FilOzone/dealbot/commit/41290ca6b2f1e2296781afc528e4e73f7c76f41d))


### Miscellaneous

* **deps:** bump the npm-dependencies group across 1 directory with 39 updates ([#732](https://github.com/FilOzone/dealbot/issues/732)) ([00bcb5b](https://github.com/FilOzone/dealbot/commit/00bcb5be9974d4defd112d365df8b52555d26019))
* **deps:** bump the npm-dependencies group across 1 directory with 5 updates ([#735](https://github.com/FilOzone/dealbot/issues/735)) ([13ce4da](https://github.com/FilOzone/dealbot/commit/13ce4da4f0a44c61086f2d7130d4603dcaacff1e))

## [1.14.1](https://github.com/FilOzone/dealbot/compare/backend-v1.14.0...backend-v1.14.1) (2026-10-17)


### Bug Fixes

* defer abandoned sweep during maintenance ([#733](https://github.com/FilOzone/dealbot/issues/733)) ([563a93c](https://github.com/FilOzone/dealbot/commit/563a93cccf5e485d2d1d7993ac97d43a2017248c))
* only defer SP-facing jobs in maintenance ([#734](https://github.com/FilOzone/dealbot/issues/734)) ([39b1760](https://github.com/FilOzone/dealbot/commit/39b1760a21eded50568c8bc7faab93175b99ed2d))
* tolerate subgraph indexing errors ([#729](https://github.com/FilOzone/dealbot/issues/729)) ([e912167](https://github.com/FilOzone/dealbot/commit/e912167a696c92ecb49a7b7f25de4a2135b49dfa))

## [1.14.0](https://github.com/FilOzone/dealbot/compare/backend-v1.13.1...backend-v1.14.0) (2026-10-08)


### Features

* **dealbot:** use subgraph data for sp cleanup ([#723](https://github.com/FilOzone/dealbot/issues/723)) ([3b0753b](https://github.com/FilOzone/dealbot/commit/3b0753b864a4369665ac09772b60616395d776a5))


### Bug Fixes

* delete data sets with finalized payment rails ([#714](https://github.com/FilOzone/dealbot/issues/714)) ([ba1b168](https://github.com/FilOzone/dealbot/commit/ba1b16812afdc1a074eb7ff049a8f0b99be2a428))
* don't crash on malformed provider ([#704](https://github.com/FilOzone/dealbot/issues/704)) ([5c22d50](https://github.com/FilOzone/dealbot/commit/5c22d5007f45a382bbf3e1e599ae11d0ebd88356))
* isolate malformed pdp offerings during sp cleanup scans ([#703](https://github.com/FilOzone/dealbot/issues/703)) ([bc40391](https://github.com/FilOzone/dealbot/commit/bc403917bf6c772444068016bfd288bd0f084368))
* mark deals cleaned up after data set removal ([#725](https://github.com/FilOzone/dealbot/issues/725)) ([aaf3cf4](https://github.com/FilOzone/dealbot/commit/aaf3cf4f2d7d7a3f194b3ab8accddb69c5eacff1))
* retry rejected lifecycle termination requests ([#713](https://github.com/FilOzone/dealbot/issues/713)) ([92b8dba](https://github.com/FilOzone/dealbot/commit/92b8dbae505d7dc2f065453cc0550ed4ee2d02b3))
* sweep delete finalized data sets ([ba1b168](https://github.com/FilOzone/dealbot/commit/ba1b16812afdc1a074eb7ff049a8f0b99be2a428))
* treat nonexistent filecoin actor as nonce 0 ([#708](https://github.com/FilOzone/dealbot/issues/708)) ([0ebce6a](https://github.com/FilOzone/dealbot/commit/0ebce6a8e6155db5878d1f762a13d56bcac53bac))


### Miscellaneous

* use getClientDataSets in abandoned_data_set_sweep job ([#709](https://github.com/FilOzone/dealbot/issues/709)) ([bf1aee5](https://github.com/FilOzone/dealbot/commit/bf1aee5ccee38b4eab4da183880e75166a9ecc90))

## [1.13.1](https://github.com/FilOzone/dealbot/compare/backend-v1.13.0...backend-v1.13.1) (2026-09-08)


### Miscellaneous

* retarget IPNI verification from advertised to synced, single cid.contact check ([#690](https://github.com/FilOzone/dealbot/issues/690)) ([9af0737](https://github.com/FilOzone/dealbot/commit/9af0737afa0292a7f007786b441e835c16d5341c))

## [1.13.0](https://github.com/FilOzone/dealbot/compare/backend-v1.12.0...backend-v1.13.0) (2026-08-25)


### Features

* add full-rate and trickle SP testing tiers ([#682](https://github.com/FilOzone/dealbot/issues/682)) ([24ed2b6](https://github.com/FilOzone/dealbot/commit/24ed2b6aab372dfadf246237bf1a2d5c034fda78))

## [1.12.0](https://github.com/FilOzone/dealbot/compare/backend-v1.11.0...backend-v1.12.0) (2026-08-14)


### Features

* **metrics:** track active datasets by provider ([#650](https://github.com/FilOzone/dealbot/issues/650)) ([1ad8053](https://github.com/FilOzone/dealbot/commit/1ad8053ccc51fea8ac651c55448112b9c9643ec3))


### Bug Fixes

* allow network migration on empty databases ([#662](https://github.com/FilOzone/dealbot/issues/662)) ([f5b6503](https://github.com/FilOzone/dealbot/commit/f5b6503d7da081671ceeee34922db4af9e194548))
* **metrics:** collect wallet balance only from the api pod ([#668](https://github.com/FilOzone/dealbot/issues/668)) ([14b8ac6](https://github.com/FilOzone/dealbot/commit/14b8ac641855f6abf86b9c166b612cc0b738a5bd))


### Miscellaneous

* replace in-memory cache with pg-backed repository ([#667](https://github.com/FilOzone/dealbot/issues/667)) ([05b63eb](https://github.com/FilOzone/dealbot/commit/05b63ebaddcd7838df392b6b9ff5f379de850349))

## [1.11.0](https://github.com/FilOzone/dealbot/compare/backend-v1.10.0...backend-v1.11.0) (2026-07-28)


### Features

* add network column to schema for multi-network support ([#463](https://github.com/FilOzone/dealbot/issues/463)) ([66621af](https://github.com/FilOzone/dealbot/commit/66621af544ba67cffa0566a648b9f9c16becc589))
* add network label to prometheus metrics ([#569](https://github.com/FilOzone/dealbot/issues/569)) ([a81a493](https://github.com/FilOzone/dealbot/commit/a81a493d97cd525ea97bffa4a89ff18d2136693c))
* **clickhouse:** route writes to per-network database ([#661](https://github.com/FilOzone/dealbot/issues/661)) ([9ccda66](https://github.com/FilOzone/dealbot/commit/9ccda6632035951d56e7c7e211d7acf97e78d904))
* remove DEALBOT_DISABLE_CHAIN config env var ([#640](https://github.com/FilOzone/dealbot/issues/640)) ([1b7486e](https://github.com/FilOzone/dealbot/commit/1b7486e3c762fb63feb83dfd410b61e82e74e5ea))


### Bug Fixes

* **retrieval:** weight random deal selection by prior retrieval count ([#660](https://github.com/FilOzone/dealbot/issues/660)) ([f1e84c7](https://github.com/FilOzone/dealbot/commit/f1e84c7290054bdd2071a71504cc8f3cc5a2eea0))
* session key permission generation ([#639](https://github.com/FilOzone/dealbot/issues/639)) ([025be31](https://github.com/FilOzone/dealbot/commit/025be313b5fdc6ab9b6fdf86211141440789ef54))


### Documentation

* update production API domain ([#635](https://github.com/FilOzone/dealbot/issues/635)) ([83ff0b5](https://github.com/FilOzone/dealbot/commit/83ff0b520d6b6885163acf8c8ef986f81cfa507b))


### Miscellaneous

* **backend:** restructure config to support both networks ([#570](https://github.com/FilOzone/dealbot/issues/570)) ([a81a351](https://github.com/FilOzone/dealbot/commit/a81a35134ccb0714c3bf78321aa69efa94cefca0))
* bump Synapse packages  ([#664](https://github.com/FilOzone/dealbot/issues/664)) ([1823217](https://github.com/FilOzone/dealbot/commit/18232171b75da2aff97724365c9d8616d292cdd4))
* **config:** per-network shared-value inheritance + resolve [#570](https://github.com/FilOzone/dealbot/issues/570) review findings ([#621](https://github.com/FilOzone/dealbot/issues/621)) ([09c959f](https://github.com/FilOzone/dealbot/commit/09c959fc3dc2b51834c31765469e8c661d7d02bd))
* **deps:** bump filecoin-pin to 1.2.0 and synapse-sdk to 1.1.0 ([#651](https://github.com/FilOzone/dealbot/issues/651)) ([02aefe1](https://github.com/FilOzone/dealbot/commit/02aefe171fcf41667b185a73b14128d5f260b17f))
* **jobs:** add fake timers to data_set_lifecycle_check tests ([#637](https://github.com/FilOzone/dealbot/issues/637)) ([207db84](https://github.com/FilOzone/dealbot/commit/207db8441cb06633b17b9c93bbc68d0d6b4e4a6d))

## [1.10.0](https://github.com/FilOzone/dealbot/compare/backend-v1.9.0...backend-v1.10.0) (2026-06-26)


### Features

* anon piece selection and retrieval ([#487](https://github.com/FilOzone/dealbot/issues/487)) ([2452e7d](https://github.com/FilOzone/dealbot/commit/2452e7deeb177ff6e94383386458f2a914ebf679))


### Bug Fixes

* **retrieval-anon:** cap in-memory download size to prevent OOM ([#615](https://github.com/FilOzone/dealbot/issues/615)) ([7b2ffd4](https://github.com/FilOzone/dealbot/commit/7b2ffd40ddbe3db18741f60c198436b179be03d3))
* **sampled:** record empty candidate pool as skipped check ([#614](https://github.com/FilOzone/dealbot/issues/614)) ([8c1e713](https://github.com/FilOzone/dealbot/commit/8c1e713233757a4e21509818f25c928de7a02a95))


### Miscellaneous

* drop derived throughput_bps column ([#613](https://github.com/FilOzone/dealbot/issues/613)) ([61e08b6](https://github.com/FilOzone/dealbot/commit/61e08b6d15d920de35a372b82671c7de56dc5eb0))
* migrate dataset termination to provider-relayed flow ([#602](https://github.com/FilOzone/dealbot/issues/602)) ([4462b76](https://github.com/FilOzone/dealbot/commit/4462b768c2d3e6ccbbe2bc11fdfa335571227f05))
* migrate to synapse-core/piece namespace API ([#620](https://github.com/FilOzone/dealbot/issues/620)) ([9606575](https://github.com/FilOzone/dealbot/commit/9606575c6ade3fd8b9c693f91742b6d57313f239))
* rename anon-retrieval -&gt; sampled-retrieval ([e4786a2](https://github.com/FilOzone/dealbot/commit/e4786a29fcaf9ee2015e7f439f4d15008f7e1c92))
* rename anon-retrieval to sampled-retrieval ([#612](https://github.com/FilOzone/dealbot/issues/612)) ([e4786a2](https://github.com/FilOzone/dealbot/commit/e4786a29fcaf9ee2015e7f439f4d15008f7e1c92))
* **sampled-retrieval:** import RetrievalStatus type for test suite ([#622](https://github.com/FilOzone/dealbot/issues/622)) ([ed7521a](https://github.com/FilOzone/dealbot/commit/ed7521ae6842fa469867202bf007e868b56cace4))

## [1.9.0](https://github.com/FilOzone/dealbot/compare/backend-v1.8.0...backend-v1.9.0) (2026-06-16)


### Features

* data set lifecycle job ([#588](https://github.com/FilOzone/dealbot/issues/588)) ([37ddd2e](https://github.com/FilOzone/dealbot/commit/37ddd2e1acffb500a95d9c8e48430d17020fd118))


### Bug Fixes

* **rpc:** raise viem RPC timeout above eRPC failover budget ([#604](https://github.com/FilOzone/dealbot/issues/604)) ([d463943](https://github.com/FilOzone/dealbot/commit/d463943c79742f441fb9330ebb045af42ca18ae8)), closes [#603](https://github.com/FilOzone/dealbot/issues/603)

## [1.8.0](https://github.com/FilOzone/dealbot/compare/backend-v1.7.0...backend-v1.8.0) (2026-06-08)


### Features

* add cid.contact ipni verification after filecoinpin.contact check ([#580](https://github.com/FilOzone/dealbot/issues/580)) ([9ca4ffa](https://github.com/FilOzone/dealbot/commit/9ca4ffa2e7027097a541719fb8e9ff7b6861733f))
* add pull_checks table to clickhouse ([#522](https://github.com/FilOzone/dealbot/issues/522)) ([4c1a9ca](https://github.com/FilOzone/dealbot/commit/4c1a9cad05cda9bbd675f3e2d72ce3b9cf08c91b))
* store deal retrieval metrics in clickhouse ([#595](https://github.com/FilOzone/dealbot/issues/595)) ([be18abe](https://github.com/FilOzone/dealbot/commit/be18abedaa0d26fb64c6b1cca43acfbb44917cf3))


### Bug Fixes

* jobs report success during dependency outages ([#592](https://github.com/FilOzone/dealbot/issues/592)) ([d934ba6](https://github.com/FilOzone/dealbot/commit/d934ba690da41833ac68aaab293efb1bf1da64d2))
* use SP IPNI timestamps ([#557](https://github.com/FilOzone/dealbot/issues/557)) ([c621f7f](https://github.com/FilOzone/dealbot/commit/c621f7fb2114b5420c25695fc494be00b086de8f))

## [1.7.0](https://github.com/FilOzone/dealbot/compare/backend-v1.6.0...backend-v1.7.0) (2026-05-22)


### Features

* add outcome label to ipniVerifyMs and track skipped verifications ([#552](https://github.com/FilOzone/dealbot/issues/552)) ([9831ff1](https://github.com/FilOzone/dealbot/commit/9831ff1d072078a94996bfa4ac414cf17859b805))
* add pull flow testing ([#504](https://github.com/FilOzone/dealbot/issues/504)) ([53faa58](https://github.com/FilOzone/dealbot/commit/53faa5819ef4d1431f8005dbf5a91bb82370e6df))
* add pull piece cleanup job for expired pieces ([#523](https://github.com/FilOzone/dealbot/issues/523)) ([321d2da](https://github.com/FilOzone/dealbot/commit/321d2daa7ef87e971c97e208d9fa71c28aa0055b))
* **retrieval:** branch piece-missing on PDP pieceLive instead of always cleanup ([#561](https://github.com/FilOzone/dealbot/issues/561)) ([9a31a7e](https://github.com/FilOzone/dealbot/commit/9a31a7ed7083c6162fe5f581fd51d962f38c0e74))


### Bug Fixes

* **deal:** wire abort signal and graceful pg-boss drain ([#567](https://github.com/FilOzone/dealbot/issues/567)) ([6e444e0](https://github.com/FilOzone/dealbot/commit/6e444e008f4d327eae56f6d6b70b50aceee5b69e))
* **retrieval:** filter random deal selection by wallet address ([#564](https://github.com/FilOzone/dealbot/issues/564)) ([e40eb7a](https://github.com/FilOzone/dealbot/commit/e40eb7a30d640bd48c1a8355c13f227babef826d))
* **retrieval:** mark deals cleaned_up when SP reports piece missing ([#556](https://github.com/FilOzone/dealbot/issues/556)) ([c3be5e3](https://github.com/FilOzone/dealbot/commit/c3be5e35f8f5db93610e0022cd92a91338321d20))
* **session-key:** register TerminateService permission ([#553](https://github.com/FilOzone/dealbot/issues/553)) ([aff0230](https://github.com/FilOzone/dealbot/commit/aff02302a30a2c36cf2773784f18d188ef4e3aa2))


### Documentation

* clarify ipniStatus=PENDING cleanup rationale in comments ([#560](https://github.com/FilOzone/dealbot/issues/560)) ([d0a2bb5](https://github.com/FilOzone/dealbot/commit/d0a2bb568fc9e6991208a335c29aa811ddc86178))
* deprecate sp-performance-query helper ([#566](https://github.com/FilOzone/dealbot/issues/566)) ([bfd8f0c](https://github.com/FilOzone/dealbot/commit/bfd8f0c4dd87fb25b23bbe34b7bfe4eb6245c3dc))


### Miscellaneous

* **metrics:** rename outcome label to value ([#568](https://github.com/FilOzone/dealbot/issues/568)) ([04c66b4](https://github.com/FilOzone/dealbot/commit/04c66b4a1082256a2e79820211e1747c9ce4ff96))
* remove legacy metrics job type references ([#536](https://github.com/FilOzone/dealbot/issues/536)) ([efae46b](https://github.com/FilOzone/dealbot/commit/efae46b59c0992466093a00fcc8a262fb579f0be))
* return 410 for expired pieces and remove eager cleanup ([#558](https://github.com/FilOzone/dealbot/issues/558)) ([9629001](https://github.com/FilOzone/dealbot/commit/9629001e8f96bf68bbe6c96ed607fa98beb0096c))

## [1.6.0](https://github.com/FilOzone/dealbot/compare/backend-v1.5.1...backend-v1.6.0) (2026-05-19)


### Features

* filter out sps with dev tags ([#526](https://github.com/FilOzone/dealbot/issues/526)) ([008f0d8](https://github.com/FilOzone/dealbot/commit/008f0d84be0ea9d51c45d4f0f882fdbae9945662))
* **retrieval:** parallel IPNI + transport with retrievalTransportStatus counter ([#538](https://github.com/FilOzone/dealbot/issues/538)) ([cbdc2c7](https://github.com/FilOzone/dealbot/commit/cbdc2c7e67bfb47d459151c4185db1ca50a620ce))
* update Synapse stack for filecoin-pin 0.21 ([008f0d8](https://github.com/FilOzone/dealbot/commit/008f0d84be0ea9d51c45d4f0f882fdbae9945662))
* update Synapse stack for filecoin-pin 0.21 ([c9ad711](https://github.com/FilOzone/dealbot/commit/c9ad711251d9d5d124aeb1841ce2464abcdbcf06))


### Bug Fixes

* **deal:** combine FWSS, PDPVerifier, and SP-HTTP probes for dataset liveness ([#537](https://github.com/FilOzone/dealbot/issues/537)) ([c7472aa](https://github.com/FilOzone/dealbot/commit/c7472aab0c86c0f8efc2fa31921119d54dbbd9c4))
* handle PDP-terminated datasets via data_set_creation repair ([#518](https://github.com/FilOzone/dealbot/issues/518)) ([7aa2f8a](https://github.com/FilOzone/dealbot/commit/7aa2f8a9671b673811a4800d79ee458076a9eaae))
* prevent concurrent insert race ([#543](https://github.com/FilOzone/dealbot/issues/543)) ([ca60378](https://github.com/FilOzone/dealbot/commit/ca603788b393626c8412e9da68b864919a6e8944))
* **retrieval:** surface silent IPNI timeouts in logs ([#539](https://github.com/FilOzone/dealbot/issues/539)) ([1ec72a2](https://github.com/FilOzone/dealbot/commit/1ec72a22a65da2362c1b0bb2b1ba43ec5822093d))
* stop retention counter double-counts ([#519](https://github.com/FilOzone/dealbot/issues/519)) ([0bb5217](https://github.com/FilOzone/dealbot/commit/0bb52177dc0bc88f108fe5a2865a9452581c0bc6))


### Miscellaneous

* ban nested ternaries via biome ([#544](https://github.com/FilOzone/dealbot/issues/544)) ([3986d52](https://github.com/FilOzone/dealbot/commit/3986d5263fac130eeddfef068d9df8265f6fd521))
* **deps:** bump node from 24-alpine to 26-alpine in /apps/backend ([#529](https://github.com/FilOzone/dealbot/issues/529)) ([a6b4c1c](https://github.com/FilOzone/dealbot/commit/a6b4c1cda5aa280c8c676c4b8369999e4f5450d5))
* update Synapse stack for filecoin-pin 0.21 ([#521](https://github.com/FilOzone/dealbot/issues/521)) ([c9ad711](https://github.com/FilOzone/dealbot/commit/c9ad711251d9d5d124aeb1841ce2464abcdbcf06))

## [1.5.1](https://github.com/FilOzone/dealbot/compare/backend-v1.5.0...backend-v1.5.1) (2026-05-07)


### Bug Fixes

* revert back to old synapse version ([#512](https://github.com/FilOzone/dealbot/issues/512)) ([9ef0235](https://github.com/FilOzone/dealbot/commit/9ef0235cb437466e36e4e0493242e3c899b3ee33))

## [1.5.0](https://github.com/FilOzone/dealbot/compare/backend-v1.4.0...backend-v1.5.0) (2026-05-05)


### Features

* add per-SP piece cleanup job to bound storage growth ([#346](https://github.com/FilOzone/dealbot/issues/346)) ([c9c50b2](https://github.com/FilOzone/dealbot/commit/c9c50b298c572830ffde6acc278b5c6b04486383))
* **ipni:** expose failureReason as top-level field on ipni_tracking_failed ([#491](https://github.com/FilOzone/dealbot/issues/491)) ([dcda80e](https://github.com/FilOzone/dealbot/commit/dcda80ef8ade2ede98126850db784372748fd1a4))
* write event data to clickhouse ([#438](https://github.com/FilOzone/dealbot/issues/438)) ([6edbc88](https://github.com/FilOzone/dealbot/commit/6edbc88775c1f5a6e30c72183b6b6d600df8f675))


### Bug Fixes

* **deal:** cancel onStored addons when upload fails ([#505](https://github.com/FilOzone/dealbot/issues/505)) ([126b2d8](https://github.com/FilOzone/dealbot/commit/126b2d8de7f9ee1490cc78ce473d4d8d759c4f10))
* **ipni:** preserve failure reason in deal-flow rethrow ([#490](https://github.com/FilOzone/dealbot/issues/490)) ([fe53f35](https://github.com/FilOzone/dealbot/commit/fe53f353efa8a7e8eecef8ae27c03b3abf43a417))
* landing page doesn't show blocked SPs ([#471](https://github.com/FilOzone/dealbot/issues/471)) ([0c8e58e](https://github.com/FilOzone/dealbot/commit/0c8e58e9385dd37cf0a788c7a7ccb1e9c4a10df0))
* make nullable entity fields explicitly typed ([#380](https://github.com/FilOzone/dealbot/issues/380)) ([872d444](https://github.com/FilOzone/dealbot/commit/872d4440102b5dcb85b1c5e02f5c84ea5aa23350))
* preserve pieceId during deal creation ([#439](https://github.com/FilOzone/dealbot/issues/439)) ([814a23b](https://github.com/FilOzone/dealbot/commit/814a23b78fb48660b2fc2e4a2b48fb294055c953))


### Miscellaneous

* remove metrics job scheduler ([#436](https://github.com/FilOzone/dealbot/issues/436)) ([430fb09](https://github.com/FilOzone/dealbot/commit/430fb09458749525373eba5163f1d2221a4747c0))
* remove per-package pnpm-lock.yaml ([#499](https://github.com/FilOzone/dealbot/issues/499)) ([63a37be](https://github.com/FilOzone/dealbot/commit/63a37be0e85f360996296d7575ceecbcd96df2cc))
* replace ConsoleLogger with nestjs-pino for ISO 8601 timestamps ([#445](https://github.com/FilOzone/dealbot/issues/445)) ([58ba4c2](https://github.com/FilOzone/dealbot/commit/58ba4c2ce44c536188718a9130f0d15cf1167321))
* upgrade synapse to latest ([#497](https://github.com/FilOzone/dealbot/issues/497)) ([24ede5d](https://github.com/FilOzone/dealbot/commit/24ede5d6f0007a27a45f08873c8ac26ae77b524e))

## [1.4.0](https://github.com/FilOzone/dealbot/compare/backend-v1.3.0...backend-v1.4.0) (2026-04-17)


### Features

* add sp blocklist to skip checks for specific providers ([#452](https://github.com/FilOzone/dealbot/issues/452)) ([2c43d4d](https://github.com/FilOzone/dealbot/commit/2c43d4de2e28f5235df5f79e2e77466812aac708))


### Bug Fixes

* make onProgress callbacks synchronous ([#447](https://github.com/FilOzone/dealbot/issues/447)) ([a0f6ebf](https://github.com/FilOzone/dealbot/commit/a0f6ebf900acbb9648df1fde32525e92c1ac558c))
* redact RPC tokens from logged deal errors ([#453](https://github.com/FilOzone/dealbot/issues/453)) ([77cac85](https://github.com/FilOzone/dealbot/commit/77cac857173c94cb5918b09a87cba9ddb5dbf22e))

## [1.3.0](https://github.com/FilOzone/dealbot/compare/backend-v1.2.0...backend-v1.3.0) (2026-04-10)


### Features

* add overdue periods gauge ([#400](https://github.com/FilOzone/dealbot/issues/400)) ([d7c3d80](https://github.com/FilOzone/dealbot/commit/d7c3d8047c9b404c0df4f799e033cf46d442efb0))
* **scripts:** add Safe Transaction Builder JSON output to fund-safe ([#431](https://github.com/FilOzone/dealbot/issues/431)) ([aa31eb9](https://github.com/FilOzone/dealbot/commit/aa31eb900b153421e05b5c4275599707faf73317))


### Bug Fixes

* capture full error cause stacks ([#444](https://github.com/FilOzone/dealbot/issues/444)) ([a43610f](https://github.com/FilOzone/dealbot/commit/a43610fb87c734119d750eabba56200cea6580be))
* convert data retention period deltas to challenges ([#429](https://github.com/FilOzone/dealbot/issues/429)) ([a79eecc](https://github.com/FilOzone/dealbot/commit/a79eecc7c06bf9553fac5de3a130c507f7b627e9))

## [1.2.0](https://github.com/FilOzone/dealbot/compare/backend-v1.1.0...backend-v1.2.0) (2026-04-02)


### Features

* session key support and Safe multisig tooling ([#416](https://github.com/FilOzone/dealbot/issues/416)) ([8d089a2](https://github.com/FilOzone/dealbot/commit/8d089a205b62b2d79a51e11c2ac89bb77090cebc))


### Bug Fixes

* pass contexts to executeUpload to avoid redundant dataset resolution ([#412](https://github.com/FilOzone/dealbot/issues/412)) ([866e664](https://github.com/FilOzone/dealbot/commit/866e6647fd83966b418c1329842b8928dea3e7fe))
* work around Lotus eth_call rejection for multisig accounts ([#419](https://github.com/FilOzone/dealbot/issues/419)) ([a66fb76](https://github.com/FilOzone/dealbot/commit/a66fb76e9cd09c472c1f0d7520a1d3b09b9f6d9d))


### Miscellaneous

* extract providers API into standalone module ([#399](https://github.com/FilOzone/dealbot/issues/399)) ([980f94f](https://github.com/FilOzone/dealbot/commit/980f94f9e89916ffe230eddf0ee1fc54f9997ff2))
* fix lint ([#430](https://github.com/FilOzone/dealbot/issues/430)) ([290d39c](https://github.com/FilOzone/dealbot/commit/290d39c0a655cb8f9cd426245a13222746a0ebeb))
* lint ([290d39c](https://github.com/FilOzone/dealbot/commit/290d39c0a655cb8f9cd426245a13222746a0ebeb))
* move `check-metric` helpers from `metrics/` to `metrics-prometheus/` ([#398](https://github.com/FilOzone/dealbot/issues/398)) ([544de7c](https://github.com/FilOzone/dealbot/commit/544de7cdc0857aa423b3b4ea9b24505dbf364b97))
* move check-metric helpers from metrics/utils to metrics-prometheus ([544de7c](https://github.com/FilOzone/dealbot/commit/544de7cdc0857aa423b3b4ea9b24505dbf364b97))
* rehome prometheus operational gauges ([#401](https://github.com/FilOzone/dealbot/issues/401)) ([58ee84f](https://github.com/FilOzone/dealbot/commit/58ee84f0f6d404ff789bcdd3dffa4fe5433f78b3))

## [1.1.0](https://github.com/FilOzone/dealbot/compare/backend-v1.0.7...backend-v1.1.0) (2026-03-31)


### Features

* support custom RPC endpoint via RPC_URL ([#409](https://github.com/FilOzone/dealbot/issues/409)) ([59e5c93](https://github.com/FilOzone/dealbot/commit/59e5c93a40e21d6a8535cf18abdba75744186fa2))

## [1.0.7](https://github.com/FilOzone/dealbot/compare/backend-v1.0.6...backend-v1.0.7) (2026-03-30)


### Miscellaneous

* **deps:** upgrade @filoz/synapse-sdk to v0.40.1 ([#404](https://github.com/FilOzone/dealbot/issues/404)) ([1f80657](https://github.com/FilOzone/dealbot/commit/1f80657dd64060abb06d968fca5e86e01489ba8f))

## [1.0.6](https://github.com/FilOzone/dealbot/compare/backend-v1.0.5...backend-v1.0.6) (2026-03-23)


### Bug Fixes

* align approved provider lookups with the configured network ([#394](https://github.com/FilOzone/dealbot/issues/394)) ([23a759f](https://github.com/FilOzone/dealbot/commit/23a759f121c5f80bcc1725fd062e449f227dd3cd))

## [1.0.5](https://github.com/FilOzone/dealbot/compare/backend-v1.0.4...backend-v1.0.5) (2026-03-22)


### Bug Fixes

* landing page renders providers ([#391](https://github.com/FilOzone/dealbot/issues/391)) ([c6ffa51](https://github.com/FilOzone/dealbot/commit/c6ffa51ef51f0aa7967767cc9d034cc2f72d5ef9))

## [1.0.4](https://github.com/FilOzone/dealbot/compare/backend-v1.0.3...backend-v1.0.4) (2026-03-21)


### Bug Fixes

* **backend:** include synapse 0.40.0 upgrade in release notes ([#388](https://github.com/FilOzone/dealbot/issues/388)) ([e38e186](https://github.com/FilOzone/dealbot/commit/e38e186af8f8ba1b8947641f1da024998529a735))

## [1.0.3](https://github.com/FilOzone/dealbot/compare/backend-v1.0.2...backend-v1.0.3) (2026-03-17)


### Bug Fixes

* create data set job only creates 1 per run ([#360](https://github.com/FilOzone/dealbot/issues/360)) ([9a6b70f](https://github.com/FilOzone/dealbot/commit/9a6b70fbf3a4690a583ca4dd732631ac98ea2ba0))
* data-retention metrics use exact subgraph values ([#365](https://github.com/FilOzone/dealbot/issues/365)) ([3682ecb](https://github.com/FilOzone/dealbot/commit/3682ecb8f5a9354b3165db0e8b41dcaed6008d28))

## [1.0.2](https://github.com/FilOzone/dealbot/compare/backend-v1.0.1...backend-v1.0.2) (2026-03-13)


### Bug Fixes

* convert all logs to structured format ([#354](https://github.com/FilOzone/dealbot/issues/354)) ([da2c4ff](https://github.com/FilOzone/dealbot/commit/da2c4ffd269ddfc2b8a224a96d632d35d20071fe))
* emit provider name prom labels ([#359](https://github.com/FilOzone/dealbot/issues/359)) ([f5ba632](https://github.com/FilOzone/dealbot/commit/f5ba632852a20848a2e445164c2467a9a93464c9))
* log provider name alongside id ([#358](https://github.com/FilOzone/dealbot/issues/358)) ([4ec58c4](https://github.com/FilOzone/dealbot/commit/4ec58c45458b47a717ef34fabccdb7d74ee0bf7c))
* more structured logs ([#352](https://github.com/FilOzone/dealbot/issues/352)) ([ac1bdaf](https://github.com/FilOzone/dealbot/commit/ac1bdafef28f88fb48fa463f6cc7f082b4695efd))
* more structured logs, more details ([#353](https://github.com/FilOzone/dealbot/issues/353)) ([9f74574](https://github.com/FilOzone/dealbot/commit/9f74574ffbd441022380d1716001dde2aef4c717))
* skip retrieval checks for inactive providers ([#356](https://github.com/FilOzone/dealbot/issues/356)) ([1d51d0a](https://github.com/FilOzone/dealbot/commit/1d51d0ad067b2d8a7965762fa7b5f90ebd51e192))

## [1.0.1](https://github.com/FilOzone/dealbot/compare/backend-v1.0.0...backend-v1.0.1) (2026-03-12)


### Bug Fixes

* **backend:** single-flight global jobs with maintenance window support ([#331](https://github.com/FilOzone/dealbot/issues/331)) ([d031262](https://github.com/FilOzone/dealbot/commit/d031262b247e9bc0e68bcb7cde245352217f6872))
* data-retention-check counter survives restarts ([#339](https://github.com/FilOzone/dealbot/issues/339)) ([c0335bb](https://github.com/FilOzone/dealbot/commit/c0335bb675273b21ea0ffafa146563d65b6b30cf))
* destructure query result array ([#351](https://github.com/FilOzone/dealbot/issues/351)) ([c07c9ce](https://github.com/FilOzone/dealbot/commit/c07c9ce23bfa7c6de5279ce4c1880940a5f2587a))
* do not create an empty data-set ([#330](https://github.com/FilOzone/dealbot/issues/330)) ([e7dba9a](https://github.com/FilOzone/dealbot/commit/e7dba9a6f63b8715fd1ca409db1658a0642f94aa))
* ensure prometheus metrics emit chain network ([#338](https://github.com/FilOzone/dealbot/issues/338)) ([2e845b7](https://github.com/FilOzone/dealbot/commit/2e845b7bd09c0fe4a82abaee0afe7f650a7d5100))
* ipni verification polls for at least 60 seconds ([#344](https://github.com/FilOzone/dealbot/issues/344)) ([24d8585](https://github.com/FilOzone/dealbot/commit/24d858579a42e9d3dc6ef2fabd190de38b0a3276))
* make time window parsing DST/timezone-stable ([#347](https://github.com/FilOzone/dealbot/issues/347)) ([e865c52](https://github.com/FilOzone/dealbot/commit/e865c5259d4f520392234e9a11d112373fa63400))

## [1.0.0](https://github.com/FilOzone/dealbot/compare/backend-v0.4.0...backend-v1.0.0) (2026-03-03)


### ⚠ BREAKING CHANGES

* remove proxy support ([#283](https://github.com/FilOzone/dealbot/issues/283))

### Features

* add metrics for data-storage-check ([#287](https://github.com/FilOzone/dealbot/issues/287)) ([34659ae](https://github.com/FilOzone/dealbot/commit/34659ae129d0cfb877f19d9f9dcb408f26214b1e))
* **backend:** add data retention polling with pdp subgraph integration ([#286](https://github.com/FilOzone/dealbot/issues/286)) ([be3c940](https://github.com/FilOzone/dealbot/commit/be3c940b9053a63856aefd0a5f690a42913831bc))
* cap deal/retrievals with abort signals ([#263](https://github.com/FilOzone/dealbot/issues/263)) ([0623bcf](https://github.com/FilOzone/dealbot/commit/0623bcfc19286ed4429296dd6b9c819116eb6c74))
* ensure SPs have MIN_NUM_DATASETS_FOR_CHECKS datasets ([#307](https://github.com/FilOzone/dealbot/issues/307)) ([576c03f](https://github.com/FilOzone/dealbot/commit/576c03f936c9421807ed975d21b472f68f574b10))


### Bug Fixes

* add explicit text type to job_schedule_state columns ([#316](https://github.com/FilOzone/dealbot/issues/316)) ([393de08](https://github.com/FilOzone/dealbot/commit/393de083e4ae88960777863cded359d946ce73f4))
* add fake timers to data_set_creation tests ([#324](https://github.com/FilOzone/dealbot/issues/324)) ([88eec3b](https://github.com/FilOzone/dealbot/commit/88eec3bc8f4e8fa56598846267feb44091c74879))
* align retrieval checks with docs ([#299](https://github.com/FilOzone/dealbot/issues/299)) ([27f9219](https://github.com/FilOzone/dealbot/commit/27f9219eb504dd5bc5716b80e675b528f83cef18))
* always disable CDN testing ([#264](https://github.com/FilOzone/dealbot/issues/264)) ([66d66df](https://github.com/FilOzone/dealbot/commit/66d66df5a2b3b0b4203b3a1338167c8bceedb9a8))
* dont let nest quit silently ([#317](https://github.com/FilOzone/dealbot/issues/317)) ([e7e42d9](https://github.com/FilOzone/dealbot/commit/e7e42d95c346e70337fdb8e7b42484fde911feb8))
* emit overall data-storage check status ([#296](https://github.com/FilOzone/dealbot/issues/296)) ([690b656](https://github.com/FilOzone/dealbot/commit/690b656ca7eaea5850f39b2f54adbd5f358e4f5a))
* emit per-block TTFB for ipfs block fetch ([#298](https://github.com/FilOzone/dealbot/issues/298)) ([6e4332f](https://github.com/FilOzone/dealbot/commit/6e4332ff1ef3f255d7fe21a33834df0bef4df9d3))
* enable typeorm logging for database queries ([#318](https://github.com/FilOzone/dealbot/issues/318)) ([61d8819](https://github.com/FilOzone/dealbot/commit/61d88199dad4f89538a378fa8fdd04ac84b54ca1))
* ipfs data is validated ([#249](https://github.com/FilOzone/dealbot/issues/249)) ([aa6ddd2](https://github.com/FilOzone/dealbot/commit/aa6ddd21749d70c247d89aba46ff32590269153c))
* log datasource startup errors ([#315](https://github.com/FilOzone/dealbot/issues/315)) ([19a7d70](https://github.com/FilOzone/dealbot/commit/19a7d709ee7e1b3e3a23a238e012081198cf6e91))
* log full pieceCid, CID, and providerAddresses ([#244](https://github.com/FilOzone/dealbot/issues/244)) ([bc9c0a2](https://github.com/FilOzone/dealbot/commit/bc9c0a2fedb3d32a77d929b60f343458d68a9fce))
* more granular job duration buckets ([#291](https://github.com/FilOzone/dealbot/issues/291)) ([36fbf28](https://github.com/FilOzone/dealbot/commit/36fbf28de424b3de5d50fe3f4e19003095653540))
* more granular throughput buckets ([#308](https://github.com/FilOzone/dealbot/issues/308)) ([24135d3](https://github.com/FilOzone/dealbot/commit/24135d320e31ee1c875b2fd65e38bc61f185a87e))
* optimize sp-performance-query.helper.ts ([#320](https://github.com/FilOzone/dealbot/issues/320)) ([45d05d4](https://github.com/FilOzone/dealbot/commit/45d05d4a07b6a8b17b1bd099d9eaf0ab284bb661))
* pgboss upgrade db migrations ([#269](https://github.com/FilOzone/dealbot/issues/269)) ([a26b14a](https://github.com/FilOzone/dealbot/commit/a26b14ad8cd9f60e5c305bc4b6ac163de04f8e6c))
* providers table is updated every 4 hours ([#268](https://github.com/FilOzone/dealbot/issues/268)) ([e5debd9](https://github.com/FilOzone/dealbot/commit/e5debd9bb27609fd20648efbd4cc786dd00d8aa4))
* providers.refresh queue is created on scheduler startup ([#302](https://github.com/FilOzone/dealbot/issues/302)) ([29b7a69](https://github.com/FilOzone/dealbot/commit/29b7a69ebfaa28902c4919b949f94fa5e1a2bb80))
* remove RETRIEVAL_TIMEOUT_BUFFER_MS ([#266](https://github.com/FilOzone/dealbot/issues/266)) ([4f650a8](https://github.com/FilOzone/dealbot/commit/4f650a809e9ab571985c718a4be7308c70a31f46))
* startup error logging ([#314](https://github.com/FilOzone/dealbot/issues/314)) ([2024276](https://github.com/FilOzone/dealbot/commit/2024276cb353520b6e6e87f24c1d55831d4ff2d8))
* use single pgboss queue to enforce per SP lock ([#247](https://github.com/FilOzone/dealbot/issues/247)) ([6fe757a](https://github.com/FilOzone/dealbot/commit/6fe757acf881405dfa6a87de0f4830a406f95154))
* use structured logging ([#312](https://github.com/FilOzone/dealbot/issues/312)) ([8dd77d8](https://github.com/FilOzone/dealbot/commit/8dd77d890e5ddeca025280976b50428c70fc2b75))


### Code Refactoring

* remove proxy support ([#283](https://github.com/FilOzone/dealbot/issues/283)) ([bb68729](https://github.com/FilOzone/dealbot/commit/bb68729d0840e3d4bb6e599264e106a773ebefac))

## [0.4.0](https://github.com/FilOzone/dealbot/compare/backend-v0.3.0...backend-v0.4.0) (2026-02-09)


### Features

* **backend:** add daily maintenance windows ([#225](https://github.com/FilOzone/dealbot/issues/225)) ([5a0e481](https://github.com/FilOzone/dealbot/commit/5a0e4815405d38159c23e1fbdbf5dc78d0bcda0d))
* **metrics:** add minimal pg-boss job health metrics ([#223](https://github.com/FilOzone/dealbot/issues/223)) ([31e2db6](https://github.com/FilOzone/dealbot/commit/31e2db6b1a4ff220648e7dc2ba8bf510b7da34bd))
* split worker and api ([#240](https://github.com/FilOzone/dealbot/issues/240)) ([bbaf671](https://github.com/FilOzone/dealbot/commit/bbaf6712bfd5df7eebcbedbb8d55e991797f08e0))


### Bug Fixes

* add local grafana and prom services ([#242](https://github.com/FilOzone/dealbot/issues/242)) ([8757943](https://github.com/FilOzone/dealbot/commit/875794385aecbdfe63f53668ff323a9c9346a419))
* delete inactive provider schedules ([#230](https://github.com/FilOzone/dealbot/issues/230)) ([74096ef](https://github.com/FilOzone/dealbot/commit/74096ef62654c10217e511aec192146d7a43ccab))
* increase concurrency for deals & retrievals ([#236](https://github.com/FilOzone/dealbot/issues/236)) ([c7d177b](https://github.com/FilOzone/dealbot/commit/c7d177bb8999b2506dfade5f434628b33acfc6f4))
* increase deal/retrieval job concurrency ([#232](https://github.com/FilOzone/dealbot/issues/232)) ([1b36f16](https://github.com/FilOzone/dealbot/commit/1b36f162e64356b25f450c3f32e50d0bd7c39164))
* limit db connections ([#243](https://github.com/FilOzone/dealbot/issues/243)) ([90d1616](https://github.com/FilOzone/dealbot/commit/90d1616fc327da57d651bdee3de2b96352dc0aa8))
* normalize job state metrics ([#234](https://github.com/FilOzone/dealbot/issues/234)) ([c04feb6](https://github.com/FilOzone/dealbot/commit/c04feb65e242fbbcf9b54924adc85749270c5255))
* web dockerFile builds ([#235](https://github.com/FilOzone/dealbot/issues/235)) ([df0fec9](https://github.com/FilOzone/dealbot/commit/df0fec9df97231dea2ab53af638cd28dbdeae914))

## [0.3.0](https://github.com/FilOzone/dealbot/compare/backend-v0.2.0...backend-v0.3.0) (2026-02-04)


### Features

* add pg-boss scheduling with per‑SP rate control and durable queues ([#181](https://github.com/FilOzone/dealbot/issues/181)) ([e781e76](https://github.com/FilOzone/dealbot/commit/e781e76094aa5fe296949ec16beba21b573e451e))
* add prometheus metrics ([#147](https://github.com/FilOzone/dealbot/issues/147)) ([6392272](https://github.com/FilOzone/dealbot/commit/6392272e8e38970495e4f55a372c6ee17faf6d17))
* deal overhaul ([#175](https://github.com/FilOzone/dealbot/issues/175)) ([40f9801](https://github.com/FilOzone/dealbot/commit/40f98012bba5909a88c657ca543c1f82f6514207))


### Bug Fixes

* allow always enabling IPNI testing ([#157](https://github.com/FilOzone/dealbot/issues/157)) ([0e5f10f](https://github.com/FilOzone/dealbot/commit/0e5f10f1376ac23277a9b3266b9bd1ddb81a97f4))
* dev-tool for testing deals+retrievals on-demand ([#167](https://github.com/FilOzone/dealbot/issues/167)) ([768263e](https://github.com/FilOzone/dealbot/commit/768263e33c3be530d38c199750bc10c32e9e45b6))
* do not wait so long for piece and ipni status ([#182](https://github.com/FilOzone/dealbot/issues/182)) ([bf16a19](https://github.com/FilOzone/dealbot/commit/bf16a1963d80087941e72f6b97a865719181bf24))
* ensure synapse-sdk errors are caught ([#179](https://github.com/FilOzone/dealbot/issues/179)) ([ad5aa55](https://github.com/FilOzone/dealbot/commit/ad5aa55655de2db88e4ffc585d7c24876854c6bd))
* import getPieceStatus logic ([#166](https://github.com/FilOzone/dealbot/issues/166)) ([8e5695b](https://github.com/FilOzone/dealbot/commit/8e5695b1fc49921537808baf9b5f5afcfd8d0d9c))
* **metrics:** export prometheus providers and proxy /metrics ([#161](https://github.com/FilOzone/dealbot/issues/161)) ([33612e4](https://github.com/FilOzone/dealbot/commit/33612e495da63fe0d3b75bc0b1f3ad2643027a95)), closes [#147](https://github.com/FilOzone/dealbot/issues/147)
* prevent upsert DB failure on duplicate SPs ([#156](https://github.com/FilOzone/dealbot/issues/156)) ([d49d614](https://github.com/FilOzone/dealbot/commit/d49d614d4b9ccf08a69bbfd58e33b870380e7fe6))
* remove kaggle/local dataset handling ([#183](https://github.com/FilOzone/dealbot/issues/183)) ([53032e1](https://github.com/FilOzone/dealbot/commit/53032e15f996bce1e94759c26f5c816597adec05))

## [0.2.0](https://github.com/FilOzone/dealbot/compare/backend-v0.1.2...backend-v0.2.0) (2026-01-23)


### Features

* use filecoin-pin for IPNI validation ([#124](https://github.com/FilOzone/dealbot/issues/124)) ([e9298ac](https://github.com/FilOzone/dealbot/commit/e9298ac9956dbf5df2f3dbd577871f2e63ef9336))


### Bug Fixes

* **backend:** negative avg time to retrieve metrics ([#140](https://github.com/FilOzone/dealbot/issues/140)) ([3da277f](https://github.com/FilOzone/dealbot/commit/3da277fcf14116b886d0e85c350083c657a78866))
* better error messages and ipni data size check fix ([#151](https://github.com/FilOzone/dealbot/issues/151)) ([a52050c](https://github.com/FilOzone/dealbot/commit/a52050cd9355ab08bd2d56500d3c69344c61a2f2))
* ENV var defaults ([#142](https://github.com/FilOzone/dealbot/issues/142)) ([24ffa9f](https://github.com/FilOzone/dealbot/commit/24ffa9f9b2493ebca7eed9a2326ea8f72336124b))
* pass valid accept/format parameter for ipfs query ([#155](https://github.com/FilOzone/dealbot/issues/155)) ([30ca5d6](https://github.com/FilOzone/dealbot/commit/30ca5d6fdc727e4e56c085142c186471c305d146))
* use node:24-alpine ([#148](https://github.com/FilOzone/dealbot/issues/148)) ([57510bf](https://github.com/FilOzone/dealbot/commit/57510bf21c277635330a6089f4fe05922f9387dc))
* use node:25-alpine for docker images ([#146](https://github.com/FilOzone/dealbot/issues/146)) ([e53ea5c](https://github.com/FilOzone/dealbot/commit/e53ea5c38b6effa4896f4e70a0c94d85d9600f29))

## [0.1.2](https://github.com/FilOzone/dealbot/compare/backend-v0.1.1...backend-v0.1.2) (2026-01-20)


### Bug Fixes

* **backend:** add optional dealbot dataset versioning ([#131](https://github.com/FilOzone/dealbot/issues/131)) ([597b6ea](https://github.com/FilOzone/dealbot/commit/597b6ea53d4ad2c9e991c97b0c07863fac1c1dab))

## [0.1.1](https://github.com/FilOzone/dealbot/compare/backend-v0.1.0...backend-v0.1.1) (2026-01-20)


### Bug Fixes

* create random data when others fail ([#127](https://github.com/FilOzone/dealbot/issues/127)) ([3d30ce7](https://github.com/FilOzone/dealbot/commit/3d30ce761ababc32ac6f38c250bbaf19df02c1e1))

## [0.1.0](https://github.com/FilOzone/dealbot/compare/backend-v0.0.1...backend-v0.1.0) (2026-01-16)


### Features

* add initial database migration for core tables ([#104](https://github.com/FilOzone/dealbot/issues/104)) ([0e47a64](https://github.com/FilOzone/dealbot/commit/0e47a64877e1fe1210689246f7bb31678ca9f927))
* **backend:** enhance CORS configuration with * support ([#117](https://github.com/FilOzone/dealbot/issues/117)) ([e484374](https://github.com/FilOzone/dealbot/commit/e4843742ab28dbd083f582ba70b59ba71a415cc4))
* kustomize for local & prod k8s ([#106](https://github.com/FilOzone/dealbot/issues/106)) ([36ef133](https://github.com/FilOzone/dealbot/commit/36ef13323198601242620536852ea67661c94be2))
* use pnpm workspace for better dx ([#96](https://github.com/FilOzone/dealbot/issues/96)) ([74e818d](https://github.com/FilOzone/dealbot/commit/74e818dc5da6b4b8d2646fbc54757f103efec100))


### Bug Fixes

* add http request and retrieval job timeouts ([#115](https://github.com/FilOzone/dealbot/issues/115)) ([edc872b](https://github.com/FilOzone/dealbot/commit/edc872bc0ac2d2d578decc2121abd0915b6735f5))
* exclude vitest.config.ts from build to prevent type errors ([#112](https://github.com/FilOzone/dealbot/issues/112)) ([5566814](https://github.com/FilOzone/dealbot/commit/556681431767b58464d754ff6645880950fcbfb0))
* **metrics:** correct totalProviders and activeProviders calculation ([#122](https://github.com/FilOzone/dealbot/issues/122)) ([75646a9](https://github.com/FilOzone/dealbot/commit/75646a9de0a24b9c64cfa52d0a8f104bbbd874b9))
* nest shutdown hooks and backend listening log ([#100](https://github.com/FilOzone/dealbot/issues/100)) ([e307089](https://github.com/FilOzone/dealbot/commit/e307089469e0ea33041bab9b9e1d4b81c398e36e))
* replace type-only imports with regular imports ([#103](https://github.com/FilOzone/dealbot/issues/103)) ([7ef731e](https://github.com/FilOzone/dealbot/commit/7ef731eb16d5ac0795ca099b19b73d9bbaac3b55))
