<?php

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

if(!$data){

    echo json_encode([
        "message" => "Помилка"
    ]);

    exit;
}

$email = $data["email"];

file_put_contents(
    "storage/subscriptions.ser",
    $email . PHP_EOL,
    FILE_APPEND
);

file_put_contents(
    "storage/log.txt",
    "Нова підписка: " . $email . PHP_EOL,
    FILE_APPEND
);

echo json_encode([
    "message" => "Форма успішно відправлена!"
]);

?>