# Changelog

## [3.0.0](https://github.com/unabandoned/xml-js/compare/xml-js-v2.0.1...xml-js-v3.0.0) (2026-12-25)


### ⚠ BREAKING CHANGES

* ship only the library, the command line tool and the types ([#85](https://github.com/unabandoned/xml-js/issues/85))

### Dependencies & maintenance

* ship only the library, the command line tool and the types ([#85](https://github.com/unabandoned/xml-js/issues/85)) ([8ca3f1a](https://github.com/unabandoned/xml-js/commit/8ca3f1afd09b2b16f77992ada544b337e68bbbd6))

## [2.0.1](https://github.com/unabandoned/xml-js/compare/xml-js-v2.0.0...xml-js-v2.0.1) (2026-12-25)


### Bug Fixes

* handle __proto__ and other built-in names in XML ([#81](https://github.com/unabandoned/xml-js/issues/81)) ([afbb02f](https://github.com/unabandoned/xml-js/commit/afbb02f07c572f464cf356b05184702a0478987c))

## [2.0.0](https://github.com/unabandoned/xml-js/compare/xml-js-v1.6.16...xml-js-v2.0.0) (2026-12-24)


### ⚠ BREAKING CHANGES

* require Node 22 and move to sax 2 ([#79](https://github.com/unabandoned/xml-js/issues/79))

### Features

* require Node 22 and move to sax 2 ([#79](https://github.com/unabandoned/xml-js/issues/79)) ([b663efc](https://github.com/unabandoned/xml-js/commit/b663efc4dd04e63ccbcad29185563f49bb84a908))

## [1.6.16](https://github.com/unabandoned/xml-js/compare/xml-js-v1.6.15...xml-js-v1.6.16) (2026-12-24)


### Bug Fixes

* accept CDATA outside a root element on sax 1.8 ([#78](https://github.com/unabandoned/xml-js/issues/78)) ([cafcf81](https://github.com/unabandoned/xml-js/commit/cafcf812fab4923fd81919d33280bc4126bb12a2))
* stop dev-only commits from cutting releases ([#46](https://github.com/unabandoned/xml-js/issues/46)) ([1a2b5f4](https://github.com/unabandoned/xml-js/commit/1a2b5f44ff97ecbe556b18bd2f6c10d6065befb1))

## [1.6.15](https://github.com/unabandoned/xml-js/compare/xml-js-v1.6.14...xml-js-v1.6.15) (2026-09-22)


### Dependencies & maintenance

* **deps:** update node.js to fa271c4 ([#37](https://github.com/unabandoned/xml-js/issues/37)) ([4670c9e](https://github.com/unabandoned/xml-js/commit/4670c9ed0ff00faa3c8df0a1cdb841895c3240b2))
* **deps:** update unabandoned/.github action to v1.0.4 ([#39](https://github.com/unabandoned/xml-js/issues/39)) ([84a44fb](https://github.com/unabandoned/xml-js/commit/84a44fb31f097170f5ea888c6171abc8cae49d6b))
* **deps:** update unabandoned/.github action to v1.0.5 ([#40](https://github.com/unabandoned/xml-js/issues/40)) ([34f4fc8](https://github.com/unabandoned/xml-js/commit/34f4fc8ea53360940c1db4b4f8f91681e0f34170))
* **deps:** update unabandoned/.github action to v1.1.0 ([#42](https://github.com/unabandoned/xml-js/issues/42)) ([a857610](https://github.com/unabandoned/xml-js/commit/a85761067744caffb9570d72bf3ee4df10feca33))

## [1.6.14](https://github.com/unabandoned/xml-js/compare/xml-js-v1.6.13...xml-js-v1.6.14) (2026-08-28)


### Dependencies & maintenance

* add .unabandoned.yml dashboard metadata ([#30](https://github.com/unabandoned/xml-js/issues/30)) ([38fc974](https://github.com/unabandoned/xml-js/commit/38fc9744b65cd9500f68d1c14b6a879c8e296524))
* **deps:** update commitlint monorepo to v21.2.2 ([#34](https://github.com/unabandoned/xml-js/issues/34)) ([d23adb6](https://github.com/unabandoned/xml-js/commit/d23adb6fa74cd6b6a14ec1cf87b4b01ffc968677))
* **deps:** update unabandoned/.github action to v1.0.1 ([#35](https://github.com/unabandoned/xml-js/issues/35)) ([d65a4bf](https://github.com/unabandoned/xml-js/commit/d65a4bfcdfde99d58d212bcb0ce4b8ad9c9c1c94))
* **deps:** update unabandoned/.github action to v1.0.2 ([#36](https://github.com/unabandoned/xml-js/issues/36)) ([ae7764d](https://github.com/unabandoned/xml-js/commit/ae7764da69b6c1d40dda0682aec283e7b6393b6e))
* **deps:** update unabandoned/.github action to v1.0.3 ([#38](https://github.com/unabandoned/xml-js/issues/38)) ([b3f261d](https://github.com/unabandoned/xml-js/commit/b3f261d96b7a42ab26ca8a23ba49be51eba648ed))
* **deps:** update unabandoned/.github digest to 88ce617 ([#29](https://github.com/unabandoned/xml-js/issues/29)) ([aea5ee3](https://github.com/unabandoned/xml-js/commit/aea5ee36acab4ad71a7a9442d1ca85e14173c14e))
* pin reusable workflows to the @unabandoned/.github v1.0.0 release ([#33](https://github.com/unabandoned/xml-js/issues/33)) ([651de10](https://github.com/unabandoned/xml-js/commit/651de101e7e3239eabbcc9a92f1acc39e514109d))

## [1.6.13](https://github.com/unabandoned/xml-js/compare/xml-js-v1.6.12...xml-js-v1.6.13) (2026-08-13)


### Dependencies & maintenance

* add Renovate config validation workflow ([#28](https://github.com/unabandoned/xml-js/issues/28)) ([9664755](https://github.com/unabandoned/xml-js/commit/9664755ec0f5e154ee163086f25e0adb054c7c2b))
* adopt jasmine 6 ([#16](https://github.com/unabandoned/xml-js/issues/16)) ([03276a1](https://github.com/unabandoned/xml-js/commit/03276a151fa71a26c0f51ece8c09846e909add49))
* adopt typescript 7 ([#19](https://github.com/unabandoned/xml-js/issues/19)) ([41a141a](https://github.com/unabandoned/xml-js/commit/41a141a68c24a9c51bc792aafb1b5aa531059efe))
* cap jasmine below 6 ([#15](https://github.com/unabandoned/xml-js/issues/15)) ([abcbf6a](https://github.com/unabandoned/xml-js/commit/abcbf6a637c40ef97b4278913281f5efbe8db360))
* **deps:** pin dependencies ([745a373](https://github.com/unabandoned/xml-js/commit/745a373d06754d745f4826a65c639a48155da45f))
* **deps:** pin dependencies ([308893b](https://github.com/unabandoned/xml-js/commit/308893b0e586ecb4d9318ed285ee42cc19095853))
* **deps:** pin unabandoned/.github action to 0a154f2 ([018ede6](https://github.com/unabandoned/xml-js/commit/018ede6e92b449a9f3dc0f1c5f201c401fa500f5))
* **deps:** pin unabandoned/.github action to 0a154f2 ([9204b92](https://github.com/unabandoned/xml-js/commit/9204b9284f8d53aead2db60f1431ee42e93a4e6d))
* **deps:** pin unabandoned/.github action to ab65947 ([baf3737](https://github.com/unabandoned/xml-js/commit/baf3737e43509f19b9d03ca8a914359660182050))
* **deps:** pin unabandoned/.github action to ab65947 ([cbd08f3](https://github.com/unabandoned/xml-js/commit/cbd08f3a42d89e5f91527d8fab9d3276e7a3d4b2))
* **deps:** update actions/checkout action to v4.4.0 ([#4](https://github.com/unabandoned/xml-js/issues/4)) ([ec18ddf](https://github.com/unabandoned/xml-js/commit/ec18ddf988431c9a31229b71257ad4a907edb175))
* **deps:** update actions/checkout action to v7 ([c4c51a3](https://github.com/unabandoned/xml-js/commit/c4c51a309e4121c735b121958491f1290ad6a42c))
* **deps:** update actions/checkout action to v7 ([9c96470](https://github.com/unabandoned/xml-js/commit/9c96470db3549674b8d7673c6308873e86e4687e))
* **deps:** update actions/setup-node action to v4.4.0 ([#7](https://github.com/unabandoned/xml-js/issues/7)) ([e874def](https://github.com/unabandoned/xml-js/commit/e874def9110e2e0204eff1aa7fb353f11fe33977))
* **deps:** update actions/setup-node action to v7 ([04109ac](https://github.com/unabandoned/xml-js/commit/04109ac394df9e9d7024c674b340a35c0f95ad46))
* **deps:** update actions/setup-node action to v7 ([ee7022c](https://github.com/unabandoned/xml-js/commit/ee7022cdef818c4bf55bd0e4b3a2a97ee1284b25))
* **deps:** update commitlint monorepo to v21 ([d65af3e](https://github.com/unabandoned/xml-js/commit/d65af3e3d8d84982ce2e6107e66a8f63051d278c))
* **deps:** update commitlint monorepo to v21 ([39899b3](https://github.com/unabandoned/xml-js/commit/39899b3532f75cc36f302cca9cfa299be6031867))
* **deps:** update dependency node to v24 ([#17](https://github.com/unabandoned/xml-js/issues/17)) ([a330902](https://github.com/unabandoned/xml-js/commit/a330902da4550f055b8f4b46c6da1ca927a7a37c))
* **deps:** update googleapis/release-please-action action to v4.4.1 ([#8](https://github.com/unabandoned/xml-js/issues/8)) ([0dfdbe8](https://github.com/unabandoned/xml-js/commit/0dfdbe8ff77890377d9aefbc6e0c0f57b19c9494))
* **deps:** update googleapis/release-please-action action to v5 ([#21](https://github.com/unabandoned/xml-js/issues/21)) ([78e7ec0](https://github.com/unabandoned/xml-js/commit/78e7ec01f85a2280de90dcd397927b980d5f400c))
* **deps:** update unabandoned/.github digest to 0a154f2 ([7d044f5](https://github.com/unabandoned/xml-js/commit/7d044f5cb46cab3beb0167abb5e678812db2ad11))
* **deps:** update unabandoned/.github digest to 0a154f2 ([27a831a](https://github.com/unabandoned/xml-js/commit/27a831ad8d0732d837e50ceffdfb05e0f3235553))
* **deps:** update unabandoned/.github digest to 6be3bc5 ([#27](https://github.com/unabandoned/xml-js/issues/27)) ([5a2313c](https://github.com/unabandoned/xml-js/commit/5a2313c759e097f3010d20b8fa5f380b86e194dc))
* fold dependency notes below consumer changes in release notes ([#9](https://github.com/unabandoned/xml-js/issues/9)) ([6112b73](https://github.com/unabandoned/xml-js/commit/6112b73fdac3628ee140317465066f0a415e4564))
* grant CodeQL/Scorecard callers the token scopes they need ([b77cbf1](https://github.com/unabandoned/xml-js/commit/b77cbf1b44da6b9be9fcf6ca51c29c99604b4750))
* pin explicit token permissions on ci and release callers ([5c106f0](https://github.com/unabandoned/xml-js/commit/5c106f0ce23b97fbc31a7e3d8a91c19346585e9c))
* run unit specs on node:test (keep tsc), thin workflow callers ([b159090](https://github.com/unabandoned/xml-js/commit/b1590908e6662969a2794c28c5636deaef196059))

## [1.6.12](https://github.com/unabandoned/xml-js/compare/xml-js-v1.6.11...xml-js-v1.6.12) (2026-08-11)


### Miscellaneous Chores

* release xml-js 1.6.12 ([e2b25e8](https://github.com/unabandoned/xml-js/commit/e2b25e8754472d95f4afa7df3d8591d99a62dc75))
