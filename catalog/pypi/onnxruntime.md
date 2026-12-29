---
schema_version: 3
description: ONNX Runtime executes machine learning models using a choice of execution providers.
description_source: https://pypi.org/pypi/onnxruntime/1.32.0/json
latest_known_version: 1.32.0
latest_known_version_source: https://pypi.org/pypi/onnxruntime/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The optional benchmark delegates model loading to another library and the deployment determines network use.
aliases: []
registry: pypi/onnxruntime
id: onnxruntime
name: ONNX Runtime
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: A local model filename does not establish a network exchange. Optional loaders and providers need separate evidence.
  sources:
    - url: https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/README.md
      title: ONNX Runtime 1.32.0 README.md
      published: null
      accessed: 2026-12-29
      quote: ONNX Runtime is a cross-platform inference and training machine-learning accelerator
    - url: https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/onnxruntime/python/onnxruntime_inference_collection.py
      title: ONNX Runtime 1.32.0 onnxruntime_inference_collection.py
      published: null
      accessed: 2026-12-29
      quote: ":param path_or_bytes: Filename or serialized ONNX or ORT format model in a byte string."
    - url: https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/setup.py
      title: ONNX Runtime 1.32.0 setup.py
      published: null
      accessed: 2026-12-29
      quote: '"onnxruntime.transformers",'
    - url: https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/onnxruntime/python/tools/transformers/benchmark.py
      title: ONNX Runtime 1.32.0 benchmark.py
      published: null
      accessed: 2026-12-29
      quote: config = AutoConfig.from_pretrained(model_name, cache_dir=cache_dir)
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The inference API does not establish how a remote model source would authenticate its responses.
  sources:
    - url: https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/README.md
      title: ONNX Runtime 1.32.0 README.md
      published: null
      accessed: 2026-12-29
      quote: ONNX Runtime is a cross-platform inference and training machine-learning accelerator
    - url: https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/onnxruntime/python/onnxruntime_inference_collection.py
      title: ONNX Runtime 1.32.0 onnxruntime_inference_collection.py
      published: null
      accessed: 2026-12-29
      quote: ":param path_or_bytes: Filename or serialized ONNX or ORT format model in a byte string."
    - url: https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/setup.py
      title: ONNX Runtime 1.32.0 setup.py
      published: null
      accessed: 2026-12-29
      quote: '"onnxruntime.transformers",'
    - url: https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/onnxruntime/python/tools/transformers/benchmark.py
      title: ONNX Runtime 1.32.0 benchmark.py
      published: null
      accessed: 2026-12-29
      quote: config = AutoConfig.from_pretrained(model_name, cache_dir=cache_dir)
summary: The inference API accepts local models. The evidence leaves network use and both capabilities unresolved for other paths.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/microsoft/onnxruntime
dependencies:
  - target: pypi/flatbuffers
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/onnxruntime/1.32.0/json
    basis: declared
  - target: pypi/ml-dtypes
    constraint: ; extra == "quantization"
    usage: possible
    source: https://pypi.org/pypi/onnxruntime/1.32.0/json
    basis: declared
  - target: pypi/numpy
    constraint: ">=1.21.6"
    usage: runtime
    source: https://pypi.org/pypi/onnxruntime/1.32.0/json
    basis: declared
  - target: pypi/packaging
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/onnxruntime/1.32.0/json
    basis: declared
  - target: pypi/protobuf
    constraint: ">=4.25.8"
    usage: runtime
    source: https://pypi.org/pypi/onnxruntime/1.32.0/json
    basis: declared
  - target: pypi/sympy
    constraint: ; extra == "symbolic"
    usage: possible
    source: https://pypi.org/pypi/onnxruntime/1.32.0/json
    basis: declared
---

The inference API accepts local models. The evidence leaves network use and both capabilities unresolved for other paths.

The [inference API](https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/onnxruntime/python/onnxruntime_inference_collection.py) accepts a filename or serialized model. The [package manifest](https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/setup.py) also lists transformer tools. The [optional benchmark](https://raw.githubusercontent.com/microsoft/onnxruntime/v1.32.0/onnxruntime/python/tools/transformers/benchmark.py) calls a model loader with a cache directory. A remote fetch depends on the loader, model and available files.
