    let todoItemsContainer = document.getElementById('todoItemsContainer');
    let addBtn = document.getElementById('addBtn');   
    let userInput = document.getElementById('todoUserInput');
    let dashBoardBtn = document.getElementById("dashboardBtn");
    let taskCount = 0;
    let newDayBtn = document.getElementById('newDayBtn');


    // Get progress list from localStorage
    function getProgressList() {
        let progressdata = localStorage.getItem("progressList");
        return progressdata ? JSON.parse(progressdata) : [];
    }
    let progressList = getProgressList();

    // Get todo list from localStorage
    function getTodoList() {
        let localTodo = localStorage.getItem("todoList");
        return localTodo ? JSON.parse(localTodo) : [];
    }
    let todoList = getTodoList();

    // Save todo list to localStorage
    function save() {
        localStorage.setItem("todoList", JSON.stringify(todoList));
    }

    // Delete a task
    function deleteTask(todoId) {
        let index = todoList.findIndex(item => "todo" + item.UniqueNo === todoId);

        if (index !== -1) {
            if (todoList[index].checkedStatus) taskCount -= 1;

            let deleteElement = document.getElementById(todoId);
            todoItemsContainer.removeChild(deleteElement);

            todoList.splice(index, 1);
            save();
        }
    }

    // Toggle todo status
    function onTodoStatus(labelId, checkboxId) {
        let labelElement = document.getElementById(labelId);
        labelElement.classList.toggle('checked');

        let index = todoList.findIndex(item => "checkbox" + item.UniqueNo === checkboxId);

        if (index !== -1) {
            if (todoList[index].checkedStatus) {
                todoList[index].checkedStatus = false;
                taskCount -= 1;
            } else {
                todoList[index].checkedStatus = true;
                taskCount += 1;
            }
            save();
        }
    }

    // Create a todo item in the DOM
    function createTodo(todo) {
        let todoId = "todo" + todo.UniqueNo;
        let checkboxId = "checkbox" + todo.UniqueNo;
        let labelId = "label" + todo.UniqueNo;
        let deleteId = "delete" + todo.UniqueNo;

        let todoItemContainer = document.createElement("li");
        todoItemContainer.id = todoId;
        todoItemContainer.classList.add("todo-item-container");
        todoItemsContainer.appendChild(todoItemContainer);

        let inputElement = document.createElement("input");
        inputElement.type = "checkbox";
        inputElement.id = checkboxId;
        inputElement.checked = todo.checkedStatus;
        inputElement.classList.add("checkbox-input");
        todoItemContainer.appendChild(inputElement);

        let labelContainer = document.createElement("div");
        labelContainer.classList.add("label-container");
        todoItemContainer.appendChild(labelContainer);

        let labelElement = document.createElement("label");
        labelElement.setAttribute("for", checkboxId);
        labelElement.classList.add("checkbox-label");
        if (todo.checkedStatus) {
            labelElement.classList.add("checked");
            taskCount += 1;
        }
        labelElement.textContent = todo.text;
        labelElement.id = labelId;
        labelContainer.appendChild(labelElement);

        let deleteIconContainer = document.createElement("div");
        deleteIconContainer.classList.add("delete-icon-container");
        deleteIconContainer.id = deleteId;
        labelContainer.appendChild(deleteIconContainer);

        let deleteIcon = document.createElement("i");
        deleteIcon.classList.add("fa-solid", "fa-trash", "delete-icon");
        deleteIconContainer.appendChild(deleteIcon);

        inputElement.onclick = function() {
            onTodoStatus(labelId, checkboxId);
        }

        deleteIconContainer.onclick = function() {
            deleteTask(todoId);
        }
    }

    // Add new task
    addBtn.onclick = function() {
        if (userInput.value === "") {
            alert("Please Enter the task");
            return;
        }
        let newtask = {
            text: userInput.value,
            UniqueNo: Date.now(),
            checkedStatus: false
        };
        todoList.push(newtask);
        createTodo(newtask);
        userInput.value = "";
        save();
    }

    // New Day: calculate percentage, then clear todo list completely
    newDayBtn.onclick = function() {
        let total_No_Of_task = todoList.length;
        let completed_task = todoList.filter(task => task.checkedStatus).length;
        let percentage = total_No_Of_task === 0 ? 0 : Math.floor((completed_task / total_No_Of_task) * 100);
        if(percentage==0){
            progressList.push(1);
        }
        else{
        progressList.push(percentage);
        }

        localStorage.setItem("progressList", JSON.stringify(progressList));

        // Clear todo list completely
        todoList = [];
        save();
        todoItemsContainer.textContent = "";
        taskCount = 0;

        console.log(progressList)
    }

    // Render todo list on page load
    taskCount = 0;
    for (let todo of todoList) {
        createTodo(todo);
    }
    /**dashboard */

    let todoMainpage=document.getElementById('todoMainpage');
    let dashboardContainer=document.getElementById('dashboardContainer');
    let backBtn=document.getElementById('backBtn');
    dashBoardBtn.onclick=function(){
    dashboardContainer.classList.remove('hidden');
    todoMainpage.classList.add('hidden');
    }
    backBtn.onclick=function(){
    dashboardContainer.classList.add('hidden');
    todoMainpage.classList.remove('hidden');
    }

    document.addEventListener('DOMContentLoaded', () => {

    // -------------------------
    // 1️⃣ Fetch Data from LocalStorage
    // -------------------------
    function getProgressData() {
        let data = localStorage.getItem("progressList");
        return data ? JSON.parse(data) : [];
    }

    let progressList = getProgressData();
    let memoryList = JSON.parse(localStorage.getItem('memoryList') || '{}');

    // -------------------------
    // 2️⃣ Pie Chart Setup
    // -------------------------
    let piechart_data = [0,0,0,0,0,0,0]; // categories: Legend → Worst
    const pieColors = ["#FFD700","#32CD32","#1E90FF","#FFA500","#FF6347","#706e6eff","#c3bbbbff"];

    function calculatePieData() {
        piechart_data = [0,0,0,0,0,0,0]; // reset
        progressList.forEach(value => {
        if(value >= 90) piechart_data[0]++;
        else if(value >= 80) piechart_data[1]++;
        else if(value >= 70) piechart_data[2]++;
        else if(value >= 50) piechart_data[3]++;
        else if(value >= 30) piechart_data[4]++;
        else if(value >= 5)  piechart_data[5]++;
        else piechart_data[6]++; // 0% or 1% treated as Worst
        });
    }

    calculatePieData();

    // -------------------------
    // 3️⃣ Hover Card Setup
    // -------------------------
    const hoverCard = document.createElement('div');
    Object.assign(hoverCard.style, {
        position: 'absolute',
        background: '#ffffff',
        color: '#333',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 10px 24px rgba(0,0,0,0.18)',
        display: 'none',
        zIndex: '9999',
        pointerEvents: 'auto',
        fontFamily: 'Segoe UI, Arial, sans-serif',
        fontSize: '14px',
        lineHeight: '1.5',
        width: '280px',
    });
    document.body.appendChild(hoverCard);

    function styledBtn(label, id, bg = '#4CAF50') {
        return `<button id="${id}" style="
        margin-top:10px;
        margin-right:8px;
        background:${bg};
        color:white;
        border:none;
        padding:8px 16px;
        border-radius:8px;
        cursor:pointer;
        font-size:14px;
        font-weight:500;
        transition:background 0.2s ease;
        " onmouseover="this.style.background='${bg === '#4CAF50' ? '#45a049' : '#357ae8'}'" 
        onmouseout="this.style.background='${bg}'">${label}</button>`;
    }

    function addCloseIcon() {
        const closeIcon = document.createElement('span');
        closeIcon.innerHTML = '&times;';
        Object.assign(closeIcon.style, {
        position: 'absolute',
        top: '8px',
        right: '12px',
        cursor: 'pointer',
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#888'
        });
        closeIcon.onclick = () => hoverCard.style.display = 'none';
        hoverCard.appendChild(closeIcon);
    }

    // -------------------------
    // 4️⃣ Bar Chart Setup
    // -------------------------
    const ctx = document.getElementById('barchart');
    let chart;
    const pageSize = 7;
    let currentPage = 0;

    function renderChartPage(page = 0) {
        const start = Math.max(progressList.length - pageSize - page * pageSize, 0);
        const end = progressList.length - page * pageSize;
        const pageData = progressList.slice(start, end);

        const labels = pageData.map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + (progressList.length - 1 - (start + i)));
        return d.toLocaleDateString('en-GB', { day:'2-digit', month:'short' });
        });

        const colors = pageData.map(value => {
        if(value >= 90) return "#FFD700";
        else if(value >= 80) return "#32CD32";
        else if(value >= 70) return "#1E90FF";
        else if(value >= 50) return "#FFA500";
        else if(value >= 30) return "#FF6347";
        else if(value >= 5) return "#706e6eff";
        else return "#c3bbbbff"; // 0 or 1% treated as Worst
        });

        const bar_data = {
        labels: labels,
        datasets: [{
            label: 'Daily Progress',
            data: pageData,
            backgroundColor: colors,
            borderColor: colors,
            borderWidth: 1
        }]
        };

        const config = {
        type: 'bar',
        data: bar_data,
        options: {
            responsive: true,
            plugins: { tooltip: { enabled: false } },
            scales: { y: { beginAtZero: true } },
            onHover: (event, elements, chartInstance) => {
            if (!elements.length) return;
            const idx = elements[0].index;
            const value = pageData[idx];
            const displayValue = value <= 1 ? 0 : value; // 1% treated as 0%
            const date = labels[idx];

            let level = '';
            if(value>=90) level='Legend';
            else if(value>=80) level='Champion';
            else if(value>=70) level='Elite';
            else if(value>=50) level='Striving';
            else if(value>=30) level='Lazy';
            else if(value>=5)  level='Slow';
            else level='Worst';

        hoverCard.innerHTML = `
  <div class="hover-card-header">${date}</div>
  <div class="hover-card-info"><strong>Progress:</strong> ${displayValue}%</div>
  <div class="hover-card-info"><strong>Level:</strong> ${level}</div>
  <div class="hover-card-button-container">
    <button id="addMemoryBtn" class="hover-card-button">Add Memory</button>
    <button id="viewBtn" class="hover-card-button secondary">View Memory</button>
  </div>
`;
            addCloseIcon();
            attachMemoryButtons(date);

            const rect = chartInstance.canvas.getBoundingClientRect();
            hoverCard.style.left = `${rect.left + window.pageXOffset + event.x + 20}px`;
            hoverCard.style.top  = `${rect.top  + window.pageYOffset + event.y + 20}px`;
            hoverCard.style.display = 'block';
            }
        }
        };

        if(chart) chart.destroy();
        chart = new Chart(ctx, config);

        ctx.onmouseleave = () => setTimeout(() => {
        if(!hoverCard.matches(':hover')) hoverCard.style.display = 'none';
        }, 50);
    }

    // -------------------------
    // 5️⃣ Memory Buttons Logic
    // -------------------------
    function attachMemoryButtons(date) {
        setTimeout(() => {
        document.getElementById('addMemoryBtn').onclick = () => {
            hoverCard.innerHTML = `
            <div style="font-weight:600;font-size:15px;margin-bottom:10px;">Add Memory – ${date}</div>
            <textarea id="memoryText" class="hover-textarea" placeholder="Write your thoughts or memory here…"></textarea>
            ${styledBtn('Save','saveBtn')}
            ${styledBtn('Cancel','cancelBtn','#777')}
            `;
            addCloseIcon();

            document.getElementById('saveBtn').onclick = () => {
            const txt = document.getElementById('memoryText').value.trim();
            if(txt){
                memoryList[date] = txt;
                localStorage.setItem('memoryList', JSON.stringify(memoryList));
                hoverCard.style.display='none';
            }
            };
            document.getElementById('cancelBtn').onclick = () => hoverCard.style.display='none';
        };

        document.getElementById('viewBtn').onclick = () => {
            const saved = memoryList[date];
            hoverCard.innerHTML = `
            <div style="font-weight:700;font-size:16px;margin-bottom:12px;">Memory</div>
            <div style="background:#f7f7f7;padding:12px;border-radius:10px;min-height:80px;white-space:pre-wrap;">
                ${saved ? saved : '<em>No memory added.</em>'}
            </div>
            `;
            addCloseIcon();
        };
        }, 0);
    }

    // -------------------------
    // 6️⃣ Pagination Buttons
    // -------------------------
    document.getElementById('prevBtn').onclick = () => {
        if((currentPage+1)*pageSize < progressList.length){
        currentPage++;
        renderChartPage(currentPage);
        }
    };
    document.getElementById('nextBtn').onclick = () => {
        if(currentPage > 0){
        currentPage--;
        renderChartPage(currentPage);
        }
    };

    renderChartPage(currentPage);

    // -------------------------
    // 7️⃣ Pie Chart Rendering
    // -------------------------
    let piechart = document.getElementById("piechart");
    let pie_data = {
        labels: ["Legend","Champion","Elite","Striving","Lazy","Slow","Worst"],
        datasets: [{
        label: 'No Of Days:',
        data: piechart_data,
        backgroundColor: pieColors,
        borderColor: pieColors,
        borderWidth: 1
        }]
    };
    let piechartConfig = {
        type: "pie",
        data: pie_data,
        options: {
        responsive: true,
        plugins: {
            legend: {
            display: true,
            position: 'bottom',
            labels: { boxWidth: 12, boxHeight: 12, padding: 10, font: { size: 12 } }
            }
        }
        }
    };
    let pieChart = new Chart(piechart, piechartConfig);

    });
    // line chart

    const lineCtx = document.getElementById('line-chart').getContext('2d');

    function renderLineChart() {
    const progressList = JSON.parse(localStorage.getItem("progressList") || "[]");
    if(progressList.length === 0) return;

    // X-axis labels → dates
    const labels = progressList.map((_, idx) => {
        const d = new Date();
        d.setDate(d.getDate() - (progressList.length - 1 - idx));
        return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    });

    const lineData = {
        labels: labels,
        datasets: [{
        label: 'Daily Progress (%)',
        data: progressList,
        fill: true,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.3,
        pointRadius: 5,
        pointHoverRadius: 7
        }]
    };

    const lineConfig = {
        type: 'line',
        data: lineData,
        options: {
        responsive: true,
        plugins: {
            legend: { display: true, position: 'top' },
            tooltip: { enabled: true }
        },
        scales: {
            y: { beginAtZero: true, title: { display: true, text: 'Progress (%)' } },
            x: { title: { display: true, text: 'Date' } }
        }
        }
    };

    new Chart(lineCtx, lineConfig);
    }

    renderLineChart();



