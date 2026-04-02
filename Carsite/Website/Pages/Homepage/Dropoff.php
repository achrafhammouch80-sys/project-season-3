<?php
function Cities()
{
    $json = file_get_contents("Website/Assets/Jsons/Cities.json");
    $cities = json_decode($json, true);

    usort($cities, function ($a, $b) {
        return strcmp($a['name'], $b['name']);
    });

    foreach ($cities as $city) {
        echo "<option>{$city['name']} ({$city['province']})</option>";
    }
}

function Fields()
{
    $time = date('H:i');

    echo '
    <div class="fields">
        <div class="field">
            <span class="title">Locations</span>
            <select class="input">
                <option disabled selected>Select your city</option>';
    Cities();
    echo '      </select>
        </div>

        <div class="field">
            <span class="title">Date</span>
            <input type="date" class="input">
        </div>

        <div class="field">
            <span class="title">Time</span>
             <input type="time" class="input" value="' . $time . '">
        </div>
    </div>
    ';
}
?>
<div class="pickup-dropoff">
    <div class="box pickup active">
        <label class="label">
            <input type="radio" name="trip_type" checked>
            Pick-Up
        </label>

        <?php Fields(); ?>
    </div>

    <div class="swap">⇅</div>

    <div class="box dropoff">
        <label class="label">
            <input type="radio" name="trip_type">
            Drop-Off
        </label>

        <?php Fields(); ?>
    </div>
</div>