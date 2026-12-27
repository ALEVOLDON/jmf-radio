#!/bin/sh
set -eu

PORT="${PORT:-8080}"
export PORT

# Optional runtime override for separated audio backend (must be http(s)://...)
if [ -n "${API_BASE_URL:-}" ]; then
  CLEAN_URL="$(printf '%s' "$API_BASE_URL" | sed 's/^[[:space:]]*//; s/[[:space:]]*$//; s:/*$::')"
  case "$CLEAN_URL" in
    http://*|https://*)
      if printf '%s' "$CLEAN_URL" | grep -Eq '^https?://[A-Za-z0-9._:/-]+$'; then
        printf 'window.__JMF_API_BASE_URL__ = "%s";\n' "$CLEAN_URL" > /usr/share/nginx/html/config.js
        echo "[jmf-radio] Configured runtime API_BASE_URL=${CLEAN_URL}"
      else
        echo "[jmf-radio] Ignoring API_BASE_URL with invalid characters" >&2
      fi
      ;;
    *)
      echo "[jmf-radio] Ignoring API_BASE_URL (must start with http:// or https://)" >&2
      ;;
  esac
fi

envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf
exec nginx -g 'daemon off;'
