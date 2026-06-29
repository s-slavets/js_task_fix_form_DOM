"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(e){var t=document.createElement("label");t.classList.add("field-label"),t.setAttribute("for",e.id);var n=e.name[0].toUpperCase()+e.name.slice(1);t.textContent=n,e.placeholder=n,e.parentElement.prepend(t)});
//# sourceMappingURL=js_task_fix_form_DOM.27c16852.js.map
