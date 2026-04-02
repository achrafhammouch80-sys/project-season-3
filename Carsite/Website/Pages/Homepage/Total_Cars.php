<?php
$totalStmt = $Connection->query("SELECT COUNT(*) as total FROM cars");
$totalCars = $totalStmt->fetch(PDO::FETCH_ASSOC)['total'];
?>

<div class="list2">
    <div class="show-more">
        <a class="button-primary" href="#">Show All Cars</a>
    </div>
    <h2 class="section-title"><?= $totalCars ?> Cars
    </h2>
</div>