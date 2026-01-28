<?php 

$database = require_once 'database.php';

ini_set('display_errors', 1);
error_reporting(E_ALL);

$db = dbConnect();

if(isset($_GET['request'])){
    switch($_GET['request']){
        case 'channels':
            $channels = dbGetChannels($db);
            echo json_encode($channels);
            break;
        default:
            echo json_encode(['error' => 'Invalid request']);
    }
}


?>