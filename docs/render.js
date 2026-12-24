// Description: Route only top-level RML headings so quoted headings remain literal.
function fun_f314aa79_render(var_f314aa79_markup_str) {
    // Parse once with the SWG converter before examining section boundaries.
    var var_f314aa79_template_obj = document.createElement("template");
    var_f314aa79_template_obj.innerHTML = RitcheyRmlParser.parse(var_f314aa79_markup_str);
    // Keep headings pending until their section contains something to show.
    var var_f314aa79_heading_obj = null;
    var var_f314aa79_holder_obj = null;
    // Snapshot children before moving them into the page.
    var var_f314aa79_nodes_arr = [].slice.call(var_f314aa79_template_obj.content.firstElementChild.children);
    var_f314aa79_nodes_arr.forEach(function (var_f314aa79_node_obj) {
        // Select the destination holder for each recognized heading.
        var var_f314aa79_name_str = var_f314aa79_node_obj.textContent.trim().toLowerCase();
        if (var_f314aa79_node_obj.tagName === "H2" || (var_f314aa79_node_obj.tagName === "H3" && var_f314aa79_name_str === "source")) {
            var_f314aa79_heading_obj = var_f314aa79_node_obj;
            var_f314aa79_holder_obj = null;
            if (var_f314aa79_name_str === "paraphrase") { var_f314aa79_holder_obj = document.getElementById("holder_4"); }
            if (var_f314aa79_name_str === "quotes") { var_f314aa79_holder_obj = document.getElementById("holder_5"); }
            if (var_f314aa79_name_str === "source") { var_f314aa79_holder_obj = document.getElementById("holder_6"); }
            return;
        }
        // Ignore material outside the supported sections.
        if (var_f314aa79_holder_obj === null) { return; }
        if (var_f314aa79_heading_obj !== null) {
            var_f314aa79_holder_obj.append(var_f314aa79_heading_obj);
            var_f314aa79_heading_obj = null;
            var_f314aa79_holder_obj.hidden = false;
            var_f314aa79_holder_obj.closest(".content_section").hidden = false;
        }
        // Make plain web origins clickable without changing book citations or RML links.
        var var_f314aa79_value_obj = var_f314aa79_node_obj.querySelector(".rml_label_value_text");
        if (var_f314aa79_value_obj !== null && var_f314aa79_node_obj.firstElementChild.textContent === "ORIGIN:" &&
            var_f314aa79_value_obj.childElementCount === 0 && /^https?:\/\/\S+$/i.test(var_f314aa79_value_obj.textContent) === true) {
            var var_f314aa79_link_obj = document.createElement("a");
            var_f314aa79_link_obj.href = var_f314aa79_value_obj.textContent;
            var_f314aa79_link_obj.textContent = var_f314aa79_value_obj.textContent;
            var_f314aa79_value_obj.replaceChildren(var_f314aa79_link_obj);
        }
        // Preserve the order of each quote and its attribution.
        var_f314aa79_holder_obj.append(var_f314aa79_node_obj);
    });
}
