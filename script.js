    const totalCapacity = 15; // Макс. сферок у игрока
    let currentLeague = 'harbinger';

    // БАЗА МОДОВ
    // id: уникальный ключ, template: текст с {val}, baseVal: базовое число, cost: цена, size: сферки, max: макс. лимит
const modsData = {
    harbinger: [
        { id: 'harb_1', template: "Your maps have {val} additional Harbingers", baseVal: 3, cost: 2, size: 1, max: 5, tough: 5 },
        { id: 'harb_2', template: "Harbingers in your Maps have {val}% chance to be replaced by a powerful Harbinger boss", baseVal: 50, cost: 6, size: 2, max: 2, tough: 12 },
        { id: 'harb_3', template: "Harbingers in your Maps have {val}% chance to drop an additional Stack of Currency Shards", baseVal: 50, cost: 2, size: 1, max: 2, tough: 5 },
        { id: 'harb_4', template: "Currency Shards dropped by Harbingers in your Maps can drop as Currency Items instead", cost: 3, size: 2, max: 1, tough: 10 },
        { id: 'harb_5', template: "Dropped shards are rolled an additional time keeping the rarest outcome", cost: 3, size: 1, max: 1, tough: 10 },
        { id: 'harb_6', template: "Harbingers in your Maps have {val}% increased Cooldown Recovery Rate", baseVal: 25, cost: 3, size: 1, max: 4, tough: 15 },
        { id: 'harb_7', template: "Harbingers spawn Empowered Obelisks, which drop Currency Shards when defeated", cost: 3, size: 1, max: 1, tough: 5 },
        { id: 'harb_8', template: "Currency Shards dropped by Harbingers are duplicated", cost: 8, size: 3, max: 1, tough: 20 }
    ],
    harvest: [
        { id: 'harv_1', template: "Lifeforce dropped by Harvest Monsters in your Maps has {val}% chance to be Duplicated", baseVal: 50, cost: 5, size: 2, max: 3, tough: 12 },
        { id: 'harv_2', template: "Harvest Monsters in your Maps drop {val}% increased Quantity of Lifeforce", baseVal: 25, cost: 3, size: 1, max: 4, tough: 8 },
        { id: 'harv_3', template: "Plants Harvested in your Maps have {val}% chance to spawn duplicated Monsters", baseVal: 6, cost: 2, size: 1, max: 5, tough: 8 },
        { id: 'harv_4', template: "Harvested Plants in your Maps have {val}% chance to spawn an additional Monster", baseVal: 15, cost: 2, size: 1, max: 5, tough: 8 },
        { id: 'harv_5', template: "Harvest Crops in your Maps have {val}% increased chance to contain a Tier 4 Plant", baseVal: 40, cost: 8, size: 1, max: 3, tough: 12 },
        { id: 'harv_6', template: "Harvests in your Maps have {val}% chance for the unchosen Crop to not wilt", baseVal: 10, cost: 6, size: 2, max: 3, tough: 15 },
        { id: 'harv_7', template: "Harvest Crops in your Maps have {val}% increased chance to contain Tier 3 Plants", baseVal: 40, cost: 4, size: 1, max: 5, tough: 8 },
        { id: 'harv_8', template: "The Sacred Grove in your Maps has {val}% chance to contain an additional Harvest", baseVal: 50, cost: 3, size: 1, max: 2, tough: 10 },
        { id: 'harv_9', template: "Harvest Crops in your Maps have {val}% reduced chance to grow Yellow Plants", baseVal: 30, cost: 1, size: 1, max: 5, tough: 5 },
        { id: 'harv_10', template: "Harvest Crops in your Maps have {val}% reduced chance to grow Blue Plants", baseVal: 30, cost: 1, size: 1, max: 5, tough: 5 },
        { id: 'harv_11', template: "Harvest Crops in your Maps have {val}% reduced chance to grow Purple Plants", baseVal: 30, cost: 1, size: 1, max: 5, tough: 5 }
    ],
    strongboxes: [
        { id: 'box_1', template: "Area contains {val} additional Strongboxes", baseVal: 3, cost: 2, size: 1, max: 5, tough: 5 },
        { id: 'box_2', template: "Strongboxes in your Maps have {val}% increased chance to be an Arcanist's Strongbox", baseVal: 100, cost: 3, size: 1, max: 3, tough: 8 },
        { id: 'box_3', template: "Strongboxes in your Maps have {val}% increased chance to be a Diviner's Strongbox", baseVal: 100, cost: 3, size: 1, max: 3, tough: 8 },
        { id: 'box_4', template: "Strongboxes in your Maps have {val}% increased chance to be a Gemcutter's Strongbox", baseVal: 100, cost: 3, size: 1, max: 3, tough: 8 },
        { id: 'box_5', template: "Strongboxes in your Maps have {val}% increased chance to be a Cartographer's Strongbox", baseVal: 100, cost: 32, size: 1, max: 3, tough: 8 },
        { id: 'box_6', template: "Currency Items from Strongboxes in your Maps are Duplicated", cost: 5, size: 2, max: 1, tough: 15 },
        { id: 'box_7', template: "Divination Cards from Strongboxes in your Maps are Duplicated", cost: 5, size: 2, max: 1, tough: 15 },
        { id: 'box_8', template: "Gems contained in Strongboxes in your Maps are Duplicated", cost: 5, size: 2, max: 1, tough: 15 },
        { id: 'box_9', template: "Maps from Strongboxes in your Maps are Duplicated", cost: 5, size: 2, max: 1, tough: 15 },
        { id: 'box_10', template: "{val}% increased Quantity of Items contained in Strongboxes in your Maps", baseVal: 20, cost: 4, size: 1, max: 3, tough: 10 },
        { id: 'box_11', template: "Strongboxes opened in your Maps have {val}% chance to be openable again", baseVal: 10, cost: 5, size: 1, max: 3, tough: 15 },
        { id: 'box_12', template: "Strongboxes in your Maps are at least Rare, Strongboxes in your Maps are Corrupted", cost: 3, size: 1, max: 1, tough: 8 },
        { id: 'box_13', template: "Strongboxes in your Maps have {val}% chance to be guarded by an additional Pack of Monsters", baseVal: 50, cost: 2, size: 1, max: 2, tough: 12 },
        { id: 'box_14', template: "Strongboxes more likely to be rarer varieties", cost: 7, size: 2, max: 1, tough: 10 },
        { id: 'box_15', template: "Many additional Strongboxes; area inhabitants lie in ambush", cost: 50, size: 3, max: 1, tough: 40 },
        { id: 'box_16', template: "{val}% increased effect of explicit Strongbox modifiers", baseVal: 75, cost: 4, size: 1, max: 3, tough: 6 }
    ]
};

    // Хранилище выбранных модов: { id_мода: количество_кликов }
    let selectedCounts = {};

    // Подсчет занятых сферок
    function getUsedCapacity() {
        let used = 0;
        for (const league in modsData) {
            modsData[league].forEach(mod => {
                const count = selectedCounts[mod.id] || 0;
                used += count * mod.size;
            });
        }
        return used;
    }

    // 1. Отрисовка верхней шкалы сферок (меняет текстуру на size_orb_active.png)
    function renderCapacity() {
        const container = document.getElementById('capacityContainer');
        const used = getUsedCapacity();
        container.innerHTML = '';

        for (let i = 0; i < totalCapacity; i++) {
            const imgSrc = i < used ? 'img/orbempty.png' : 'img/orbfilled.png';
            container.innerHTML += '<img src="' + imgSrc + '" class="capacity-orb" alt="orb">';
        }
    }

    // 2. Отрисовка таблицы слева
    function renderMods() {
        const tableBody = document.getElementById('modsTableBody');
        const list = modsData[currentLeague] || [];
        const freeCapacity = totalCapacity - getUsedCapacity();
        tableBody.innerHTML = '';

        list.forEach(mod => {
            const count = selectedCounts[mod.id] || 0;
            const isMaxed = count >= mod.max;
            const noSpace = mod.size > freeCapacity;
            const isDisabled = isMaxed || noSpace;

            // Формируем текст для левой таблицы с базовым значением
            const descText = mod.template.replace('{val}', mod.baseVal);

            let sizeIconsHtml = '';
            for (let i = 0; i < mod.size; i++) {
                sizeIconsHtml += '<img src="img/orbfilled.png" class="size-orb" alt="orb">';
            }

            const tr = document.createElement('tr');
            if (isDisabled) tr.classList.add('disabled');

            tr.innerHTML =
                '<td class="col-desc">' + descText + '</td>' +
                '<td class="col-cost">' + mod.cost + ' <img src="img/ChaosOrb.png" class="currency-icon" alt="chaos"></td>' +
                '<td class="col-size">' + sizeIconsHtml + '</td>' +
                '<td class="col-limit">' + count + '/' + mod.max + '</td>';

            // Клик по строке мода
            tr.addEventListener('click', () => {
                if (!isDisabled) {
                    selectedCounts[mod.id] = count + 1;
                    updateAll();
                }
            });

            tableBody.appendChild(tr);
        });
    }

    // 3. Отрисовка правой колонки с суммированными значениями
    function renderSummary() {
        const listContainer = document.getElementById('activeModsList');
        const costDisplay = document.getElementById('totalCostDisplay');
        listContainer.innerHTML = '';
        let totalCost = 0;

        for (const league in modsData) {
            modsData[league].forEach(mod => {
                const count = selectedCounts[mod.id] || 0;
                if (count > 0) {
                    const summedVal = mod.baseVal * count;
                    let finalText = mod.template.replace('{val}', summedVal);
                    if (!mod.template.includes('{val}') && count > 1) {
                        finalText += ` (x${count})`;
                    }
                    totalCost += mod.cost * count;

                    const item = document.createElement('div');
                    item.className = 'active-mod-item';
                    item.innerHTML = '<span>' + finalText + '</span>';

                    // Кнопка минус 1 уровень по клику на крестик справа от мода
                    const removeBtn = document.createElement('button');
                    removeBtn.className = 'remove-mod-btn';
                    removeBtn.innerHTML = '&minus;';
                    removeBtn.title = 'Убрать 1';
                    removeBtn.addEventListener('click', () => {
                        selectedCounts[mod.id]--;
                        updateAll();
                    });

                    item.appendChild(removeBtn);
                    listContainer.appendChild(item);
                }
            });
        }

        costDisplay.innerHTML = totalCost > 0
            ? 'Total: ' + totalCost + ' <img src="img/ChaosOrb.png" class="currency-icon" alt="chaos">'
            : '';

        // Обновление значка цены на Атласе
        const atlasBadge = document.getElementById('atlasCostBadge');
        const atlasValue = document.getElementById('atlasCostValue');

        if (totalCost > 0) {
            atlasBadge.style.display = 'flex';
            atlasValue.textContent = totalCost;
        } else {
            atlasBadge.style.display = 'none';
        }
    }


        // Новая функция для расчета и отрисовки полоски Toughness
    function renderToughness() {
        let totalToughness = 0;
        for (const league in modsData) {
            modsData[league].forEach(mod => {
                const count = selectedCounts[mod.id] || 0;
                totalToughness += count * (mod.tough || 0);
            });
        }
        // Ограничиваем максимум 100%, чтобы полоска не вылезала за рамку
        const percent = Math.min(totalToughness, 100);
        document.getElementById('toughnessFill').style.width = percent + '%';
    }

    // Обновить все элементы интерфейса сразу
    function updateAll() {
        renderCapacity();
        renderMods();
        renderSummary();
        renderToughness();
    }

    // Переключение вкладок лиг
    const leagueBtns = document.querySelectorAll('.league-btn');
    leagueBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            leagueBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLeague = btn.getAttribute('data-league');
            renderMods();
        });
    });

    // Кнопка полного сброса
    document.getElementById('resetModsBtn').addEventListener('click', () => {
        selectedCounts = {};
        updateAll();
    });

    // Первый запуск при загрузке
    updateAll();

    // Открытие и закрытие модального окна
    const openBtn = document.getElementById('openMods');
    const closeBtn = document.getElementById('closeMods');
    const modal = document.getElementById('modsModal');

    openBtn.addEventListener('click', () => modal.classList.add('active'));
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
