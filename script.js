let list=[]
let filterTmp=[]

const ul = document.querySelector('.list')

// 渲染
const renderLi = function(state=0) {
    filterTmp = list;
    if(state === 1) {
        filterTmp = list.filter(item => item.status === false);
    }
    if(state === 2) {
        filterTmp = list.filter(item => item.status === true);
    }
    console.log('list',list);
    let ulli = '';
    filterTmp.forEach((item,idx) => {
        ulli += `
        <li>
              <label class="checkbox" for="">
                <input type="checkbox" data-index="${idx}" ${item.status ? 'checked' : ''} />
                <span>${item.do}</span>
              </label>
              <a href="#" class="delete"></a>
            </li>
        `;
    });
    ul.innerHTML = ulli;

    // 待完成
    footercount =list.filter(item => item.status===false).length;
    footInfo = document.querySelector('.list_footer p');
    footInfo.textContent = `${footercount} 個待完成項目`;
};



// 輸入待辦
const input = document.querySelector('.input_add');
const addBtn = document.querySelector('.btn_add');
addBtn.addEventListener('click', function(e) {
    
    if(e.target.nodeName === 'A') {
        let obj ={
            do:input.value,
            status:false
        }
        list.push(obj);
        input.value = '';
        renderLi();
        
    }
});

// 刪除
ul.addEventListener('click', function(e) {
    if(e.target.nodeName === 'INPUT'){
        targetLi =list[e.target.dataset.index]
        targetLi.status = !targetLi.status
        list[e.target.dataset.index].status = targetLi.status;
        renderLi();
    }
    console.log(list);
})


// 清除已完成項目
footDel = document.querySelector('.list_footer a');
footDel.addEventListener('click', function(e) {
    console.log('清除已完成項目');
    const tmpList = list.filter(item => item.status === false);
    list = tmpList;
    renderLi();
});

// 切換頁籤
tab = document.querySelector('.tab');
tab.addEventListener('click', function(e) {
    tabLi = document.querySelectorAll('.tab li');
    tabLi.forEach(item => {
        item.className = '';
    });
    if (e.target.nodeName === 'LI') {
        e.target.className = 'active';

        // 全部
        if (e.target.textContent === '全部') {
            // 全部
            renderLi(0);
        } else if (e.target.textContent === '待完成') {
            renderLi(1);
            // 待完成
        } else {
            // 已完成
            renderLi(2);
        }
        
    }
});

// init
renderLi();