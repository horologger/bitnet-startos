FROM ghcr.io/kth8/bitnet:latest

# kth8/bitnet's Containerfile only builds `llama-cli`. Build the additional
# `llama-server` target here using the cmake `build/` dir that's already
# populated in the base image. Incremental — picks up the existing cache.
RUN cmake --build /BitNet/build --target llama-server --config Release
