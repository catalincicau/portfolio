<?php
/**
 * api/login.php — autenticação do editor.
 * Lê credenciais do .env (raiz), compara hash, cria sessão PHP.
 */
declare(strict_types=1);
session_start();
header('Content-Type: application/json; charset=utf-8');

// ---------- 1. Carregar .env ----------
$env = parse_ini_file(__DIR__ . '/../.env');
if ($env === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'erro' => '.env em falta ou mal formado.']);
    exit;
}

// ---------- 2. Ler o corpo do pedido ----------
$corpo = json_decode(file_get_contents('php://input'), true);
$utilizador = $corpo['utilizador'] ?? '';
$password = $corpo['password'] ?? '';

// ---------- 3. Verificar credenciais ----------
$hashGuardado = $env['ADMIN_PASSWORD_HASH'] ?? '';
$utilizadorEsperado = $env['ADMIN_USER'] ?? '';

if ($utilizador !== $utilizadorEsperado || !password_verify($password, $hashGuardado)) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'erro' => 'Credenciais inválidas.']);
    exit;
}

// ---------- 4. Sessão autenticada ----------
session_regenerate_id(true);
$_SESSION['admin_autenticado'] = true;
$_SESSION['admin_desde'] = time();

echo json_encode(['ok' => true, 'mensagem' => 'Sessão iniciada.']);