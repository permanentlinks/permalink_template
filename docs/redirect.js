// Description: Offer a cancellable redirect only for a configured web address.
function fun_c913c951_redirect(var_c913c951_url_str) {
    // Show the configured URL verbatim and avoid parsing it as markup.
    var var_c913c951_notice_obj = document.getElementById("redirect");
    var var_c913c951_link_obj = document.getElementById("destination");
    var_c913c951_link_obj.href = var_c913c951_url_str;
    var_c913c951_link_obj.textContent = var_c913c951_url_str;
    var_c913c951_notice_obj.hidden = false;
    // Use elapsed time so delayed callbacks do not accumulate drift.
    var var_c913c951_deadline_num = performance.now() + 15000;
    var var_c913c951_timer_num = window.setInterval(function () {
        var var_c913c951_seconds_num = Math.ceil((var_c913c951_deadline_num - performance.now()) / 1000);
        if (var_c913c951_seconds_num <= 0) {
            // Replace the permalink in history to prevent a Back button loop.
            window.clearInterval(var_c913c951_timer_num);
            window.location.replace(var_c913c951_url_str);
            return;
        }
        // Update both the numeral and its singular or plural unit.
        document.getElementById("countdown").textContent = var_c913c951_seconds_num;
        var var_c913c951_unit_str = "seconds";
        if (var_c913c951_seconds_num === 1) { var_c913c951_unit_str = "second"; }
        document.getElementById("unit").textContent = var_c913c951_unit_str;
    }, 250);
    // Cancel before replacing the notice and retain keyboard focus.
    document.getElementById("stay").addEventListener("click", function () {
        window.clearInterval(var_c913c951_timer_num);
        var_c913c951_link_obj.textContent = "here";
        var_c913c951_notice_obj.replaceChildren("You've chosen to stay on this page. You can still visit the destination URL by manually clicking ", var_c913c951_link_obj, ".");
        var_c913c951_link_obj.focus();
    });
}
