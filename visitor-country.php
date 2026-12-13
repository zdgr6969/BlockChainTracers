<?php
// Cloudflare can supply an approximate country for proxied requests.
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: private, no-store');
header('Vary: CF-IPCountry');
$countryCode = strtoupper(trim($_SERVER['HTTP_CF_IPCOUNTRY'] ?? ''));
if (!preg_match('/^[A-Z]{2}$/', $countryCode) || in_array($countryCode, ['XX', 'ZZ'], true)) {
    $countryCode = null;
}
echo json_encode(['countryCode' => $countryCode]);
