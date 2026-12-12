import { demoShell } from "./shared.js"
import { uiText as t } from "./demo-locale.js"

const fields = { name: "string", age: "integer", active: "boolean" }

export function mount(stage) {
  stage.innerHTML = demoShell(
    "schema",
    "jscheam",
    `
 <div class="schema-builder">
   <fieldset>
     <legend>${t("Choose fields", "필드 선택")}</legend>
     ${Object.entries(fields)
       .map(
         ([key, type]) =>
           `<label><input type="checkbox" value="${key}" ${key === "age" ? "" : "checked"}/> ${key}<code>${type}</code></label>`,
       )
       .join("")}
   </fieldset>
   <div class="schema-output">
     <h3>JSON Schema <span>Draft 7</span></h3>
     <pre aria-live="polite"></pre>
   </div>
 </div>`,
  )
  const builder = stage.querySelector(".schema-builder")
  const update = () => {
    const properties = {}
    for (const input of builder.querySelectorAll("input:checked"))
      properties[input.value] = { type: fields[input.value] }
    builder.querySelector("pre").textContent = JSON.stringify({ type: "object", properties }, null, 2)
  }
  builder.addEventListener("change", update)
  update()
}
