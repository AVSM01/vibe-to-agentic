# Rust stack menu

A menu for the Rust stack elective (after Phase 5). In this course Rust is a **second backend language**, not a replacement for the reference stack: keep the React and TypeScript frontend, and move a service to Rust when it needs speed, low memory use, or strong correctness guarantees (a high-traffic API, a worker that crunches data, a CLI, or a desktop app).

Learn it after you can build the platform API in Express. The ideas carry over; the borrow checker is the new part.

## When Rust earns its place

| Use Rust for | Keep TypeScript for |
|---|---|
| Hot paths: high request volume, heavy computation, real-time processing | Most product APIs, where shipping speed matters more than raw speed |
| Long-running workers and data pipelines | Frontend and anything React touches |
| CLIs and developer tools | Quick integrations and glue code |
| Desktop apps (with Tauri) and WebAssembly modules | Prototypes |

## The menu

| Category | Reference pick | Alternatives |
|---|---|---|
| Toolchain | rustup, cargo, rustfmt, clippy | — |
| Async runtime | Tokio | smol |
| Web framework | Axum | Actix Web, Rocket, Poem |
| Middleware | tower, tower-http | — |
| Serialization | serde, serde_json | — |
| Validation | validator, or typed newtypes | garde |
| MongoDB (keeps the MERN data layer) | mongodb (official driver) | — |
| SQL databases | SQLx (compile-time checked queries) | SeaORM, Diesel |
| Redis | redis-rs, fred | — |
| HTTP client | reqwest | hyper |
| Errors | thiserror (libraries), anyhow (apps) | — |
| Config | figment, config | dotenvy |
| Auth | jsonwebtoken, argon2 | — |
| Logs and tracing | tracing, tracing-subscriber, OpenTelemetry | — |
| Background jobs | Tokio tasks, apalis | A queue in Redis |
| CLI | clap | — |
| Desktop apps | Tauri (with a React frontend) | — |
| WebAssembly | wasm-bindgen, wasm-pack | — |
| Rust frontends (optional) | Leptos, Dioxus | Yew |
| LLM calls | reqwest against the provider's HTTP API | Community SDKs |
| Testing | cargo test, tokio::test, insta (snapshots) | proptest (property tests) |
| API types shared with TypeScript | An OpenAPI spec (utoipa) generating the TS client | ts-rs |
| Containers | Multi-stage Docker builds to a small image | cargo-chef for build caching |

## A first project

Rebuild one endpoint of the platform API (for example, lesson progress) as an Axum service reading the same MongoDB. Put both behind the same API route, compare latency and memory under load, and write up whether the rewrite was worth it. That write-up is the point: knowing when not to use Rust is part of knowing Rust.
