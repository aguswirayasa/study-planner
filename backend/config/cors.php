<?php

/*
 * Konfigurasi CORS (Cross-Origin Resource Sharing) untuk Study Planner API.
 *
 * Konfigurasi ini mengizinkan frontend React (localhost:5173) untuk
 * berkomunikasi dengan Laravel API backend.
 */

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => ['*'],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,
];
