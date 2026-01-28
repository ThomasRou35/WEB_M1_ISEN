<?php
$constants = require_once 'constant.php';

function dbConnect() {
    global $constants;
    $conn = new PDO(

        "pgsql:host={$constants['DB_HOST']};port={$constants['DB_PORT']};dbname={$constants['DB_NAME']}",
        $constants['DB_USER'],
        
        $constants['DB_PASSWORD']
    );
    return $conn;
}

function dbGetChannels($db) {
    $stmt = $db->prepare("SELECT * FROM channels");
    $stmt->execute();
    return $stmt->fetchAll(PDO::FETCH_ASSOC);
}

?>