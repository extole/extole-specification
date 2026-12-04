# Changelog

## [2.0.0](https://github.com/extole/extole-specification/compare/v1.1.2...v2.0.0) (2026-12-04)


### ⚠ BREAKING CHANGES

* openapi/component-building-blocks.json and postman/component-building-blocks.json are now feature-building-blocks.json.
* openapi/management-expert.json and postman/management-expert.json are now openapi/component-building-blocks.json and postman/component-building-blocks.json.

### Features

* list the bundles in published-bundles.json ([dfc9d4f](https://github.com/extole/extole-specification/commit/dfc9d4f6e9b09df485bbb499f085a01915d1d12b))
* ship published-bundles.json in the npm package ([154adf6](https://github.com/extole/extole-specification/commit/154adf67181fce91f5968d4e4d7bd5233f32287c))


### Bug Fixes

* **postman:** remove the collections of bundles that are gone ([d872590](https://github.com/extole/extole-specification/commit/d8725906f1e69873b5e859196e7f642c44b1087b))


### Code Refactoring

* rename management-expert.json to component-building-blocks.json ([f4e7363](https://github.com/extole/extole-specification/commit/f4e73638300310732737ae020f601ec7d0bf8f6a))
* rename the expert bundle to feature-building-blocks ([61fa76e](https://github.com/extole/extole-specification/commit/61fa76e48661db30cd56d9e87abe8e3438569eb2))

## [1.1.2](https://github.com/extole/extole-specification/compare/v1.1.1...v1.1.2) (2026-07-16)


### Bug Fixes

* keep Postman request bodies from OpenAPI examples ([34eb42f](https://github.com/extole/extole-specification/commit/34eb42fb2e0da407e81373781f29eec2a352e902))
* recreate Postman collections on publish instead of PUT update ([41daafd](https://github.com/extole/extole-specification/commit/41daafd31ba8f97e30a54f8c9c4b1150c11973e1))
* recreate Postman collections on publish instead of PUT update ([d073233](https://github.com/extole/extole-specification/commit/d07323367e4d4eb126daa84d3a2b5506970f17eb))
* scope publish fix to DELETE+POST scripts only ([06f1f7f](https://github.com/extole/extole-specification/commit/06f1f7f28c2c49c11e2821a34d85ddb501db5ba5))
* use parametersResolution Example for OpenAPI to Postman conversion ([94f34f3](https://github.com/extole/extole-specification/commit/94f34f310bd0a00b93610aadaf5b7ae7ba1b7f6e))
* use parametersResolution Example for OpenAPI to Postman conversion ([1d58afa](https://github.com/extole/extole-specification/commit/1d58afa61dbea76481555d90afc9d1661604bafb))

## [1.1.1](https://github.com/extole/extole-specification/compare/v1.1.0...v1.1.1) (2026-07-08)


### Bug Fixes

* **postman:** organize generated collections by OpenAPI tags instead of paths ([#13](https://github.com/extole/extole-specification/issues/13)) ([46a6176](https://github.com/extole/extole-specification/commit/46a617614aedd7f1b5a9c26acfed6f2f024fe6b1))

## [1.1.0](https://github.com/extole/extole-specification/compare/v1.0.0...v1.1.0) (2026-06-30)


### Features

* publish Postman collections via CI with verification ([20e1acb](https://github.com/extole/extole-specification/commit/20e1acbae7e6891e9736af19c8467e72958897f7))
* publish Postman collections via CI with verification ([e0813c0](https://github.com/extole/extole-specification/commit/e0813c0ce272a1f655431544e2e5cc85cd2f7f7a))
* sync specs from extole/openapi (openapi @ c9f5752) ([31ec099](https://github.com/extole/extole-specification/commit/31ec0992fd5951b8ae34d0c4529554479b0795c0))
* sync specs from extole/openapi (openapi @ f7c57fc) ([cdbfe03](https://github.com/extole/extole-specification/commit/cdbfe03a9a8e7d25c49bc45b9b66945b1ba66b5b))
* sync specs from extole/openapi (pluribus master @ 0f4f03b) (openapi @ 59a83a5) ([55c25f5](https://github.com/extole/extole-specification/commit/55c25f53dc398866c00f9106034c4eec350236f8))


### Bug Fixes

* make Postman build output deterministic for CI git-clean check ([fe078d7](https://github.com/extole/extole-specification/commit/fe078d73c19675618ff200b9be05206d8a86ac7c))

## 1.0.0 (2026-05-29)


### Features

* scaffold public OpenAPI and Postman specification repo ([656bf86](https://github.com/extole/extole-specification/commit/656bf86ea7465603c3ae36aed3fce32b75e34c86))

## Changelog
