$("#mole1").hide();
$("#mole2").hide();
$("#mole3").hide();
$("#mole4").hide();
$("#mole5").hide();
$("#mole6").hide();

var score = 0;


setInterval(function() {
    let mole = Math.floor(Math.random() * 6) + 1;
    $("#mole" + mole).show();

    setTimeout(function() {
        $("#mole" + mole).hide();
    }, Math.floor(Math.random() * 2000) + 500);
}, Math.floor(Math.random() * 2000) + 500);

function whackMole(moleId) {
    $("#" + moleId).hide();
    score++;
    $("#score").text(score);
}