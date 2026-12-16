<?php
/**
 * api/save.php — grava o portfolio.json. Exige sessão autenticada.
 */
declare(strict_types=1);
session_start();
header('Content-Type: application/json; charset=utf-8');

// ---------- 0. Exigir autenticação ----------
if (empty($_SESSION['admin_autenticado'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'erro' => 'Sessão expirada. Volta a iniciar sessão.']);
    exit;
}

// ---------- 1. Apenas POST ----------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'erro' => 'Método não permitido. Usar POST.']);
    exit;
}

// ---------- 2. Ler e validar o JSON ----------
$bruto = file_get_contents('php://input');
$dados = json_decode($bruto, true);
if ($dados === null) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'erro' => 'JSON inválido: ' . json_last_error_msg()]);
    exit;
}

// ---------- 3. Validação mínima de estrutura ----------
$obrigatorios = ['meta', 'hero', 'about', 'education', 'certifications', 'skills', 'experience', 'projects', 'contact'];
$faltando = array_values(array_diff($obrigatorios, array_keys($dados)));
if ($faltando !== []) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'erro' => 'Faltam secções obrigatórias: ' . implode(', ', $faltando)]);
    exit;
}

// ---------- 4. Backup + gravação atómica ----------
$destino = __DIR__ . '/../portfolio.json';
$backup  = __DIR__ . '/../portfolio.back.json';

if (file_exists($destino) && !file_exists($backup)) {
    copy($destino, $backup);
}

$tmp = $destino . '.tmp';
$formatado = json_encode($dados, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

if (file_put_contents($tmp, $formatado) === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'erro' => 'Não foi possível escrever o ficheiro.']);
    exit;
}
if (!rename($tmp, $destino)) {
    @unlink($tmp);
    http_response_code(500);
    echo json_encode(['ok' => false, 'erro' => 'Falha ao substituir o portfolio.json.']);
    exit;
}

echo json_encode(['ok' => true, 'mensagem' => 'portfolio.json gravado com sucesso.']);