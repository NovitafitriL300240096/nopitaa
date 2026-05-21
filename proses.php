<?php

if($_SERVER["REQUEST_METHOD"] == "POST"){

    $nama   = htmlspecialchars($_POST['nama']);
    $nim    = htmlspecialchars($_POST['nim']);
    $prodi  = htmlspecialchars($_POST['prodi']);
    $email  = htmlspecialchars($_POST['email']);
    $alamat = htmlspecialchars($_POST['alamat']);

} else {
    header("Location: index.php");
    exit();
}

?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hasil Form</title>

    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">

    <h2>Data Identitas</h2>

    <div class="hasil">
        <p><strong>Nama :</strong> <?php echo $nama; ?></p>
        <p><strong>NIM :</strong> <?php echo $nim; ?></p>
        <p><strong>Program Studi :</strong> <?php echo $prodi; ?></p>
        <p><strong>Email :</strong> <?php echo $email; ?></p>
        <p><strong>Alamat :</strong> <?php echo $alamat; ?></p>
    </div>

</div>

</body>
</html>