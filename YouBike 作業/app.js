// 程式碼寫這裡
document.addEventListener("DOMContentLoaded", () => {
  const api =
    "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json"

  const keyword = document.querySelector("#searchKeyword")
  const form = document.querySelector("#searchForm")

  form.addEventListener("submit", (e) => {
    e.preventDefault()
    const query = keyword.value.trim() // trim方法刪除前後多餘空白字元

    if (query != "") {
      fetch(api)
        .then((response) => {
          return response.json()
        })
        .then((sites) => {
          const siteList = document.querySelector(".siteList")
          siteList.innerHTML = "" // 把表單的字全部清除

          sites
            .filter((site) => {
              return site.ar.includes(query) // JSON內的ar字串符合query查詢的字就留下
            })
            .forEach((site) => {
              const item = `<li class="list-group-item fs-5">
                              <i class="fas fa-bicycle"></i>
                              ${site.sna.replace("YouBike2.0_", "")} (${
                site.available_rent_bikes
              })<br />
                              <small class="text-muted">${site.ar}</small>
                            </li>`
              siteList.insertAdjacentHTML("beforeend", item)
            })
        })
    }
  })
})
