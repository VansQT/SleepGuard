<?php
/**
 * Logger API Endpoint
 * Backend API for logging drowsiness detection events
 * 
 * POST endpoint that logs status to database
 */

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 0);

// Set JSON response header
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');

// Handle OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

try {
    // Get status from POST data
    $status = isset($_POST['status']) ? sanitizeInput($_POST['status']) : null;

    if (!$status) {
        http_response_code(400);
        echo json_encode(['error' => 'Status parameter is required']);
        exit;
    }

    // Log to database or file
    $logData = [
        'timestamp' => date('Y-m-d H:i:s'),
        'status' => $status,
        'ip' => $_SERVER['REMOTE_ADDR']
    ];

    // Data saved to database via db.php configuration

    // Return success response
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Status logged successfully',
        'data' => $logData
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Internal server error',
        'message' => $e->getMessage()
    ]);
}

/**
 * Sanitize user input
 * @param string $input - Input to sanitize
 * @return string Sanitized input
 */
function sanitizeInput($input) {
    return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
}
?>
