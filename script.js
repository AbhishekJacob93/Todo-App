
        let inputData = document.querySelector(".input_text");
        let inputBtn = document.getElementById("input_btn");
        let inputTextPush = document.querySelector(".todo_item");




        const getTodoListFromLocal = () => {

            return JSON.parse(localStorage.getItem("todo_data"));


        };

        const addTodoListLocalStorage = (arr) => {
            return localStorage.setItem("todo_data", JSON.stringify(arr));

        };


        let arr = getTodoListFromLocal() || [];

        console.log(arr);


        const addTodoDynamicElement = (curEle) => {



            let pushTextData = document.createElement("ul");
            pushTextData.classList.add("pushTextContainer");
            pushTextData.innerHTML = `<li class ="pushTextPara">${curEle}</li> <button class="delete_btn">Delete</button>`
            inputTextPush.append(pushTextData);


        };




        const getData = (e) => {
            e.preventDefault();

            //  console.log(inputData.value);
            let inputTrim_Value = inputData.value.trim();
            let pushTextData = document.createElement("ul");
            pushTextData.classList.add("pushTextContainer");
            pushTextData.innerHTML = `<li class ="pushTextPara">${inputTrim_Value}</li> <button class="delete_btn">Delete</button>`

            if (inputTrim_Value !== "" && !arr.includes(inputTrim_Value)) {


                arr.push(inputTrim_Value);
                inputTextPush.append(pushTextData);
                arr = [...new Set(arr)];
                localStorage.setItem("todo_data", JSON.stringify(arr));

            }

            






            inputData.value = "";

        }

        const showTodoList = () => {


            arr.forEach((curElem) => {
                addTodoDynamicElement(curElem);
            })
        };




        showTodoList();

        const removeElem = (e) => {
            console.log(e.target);
            const todoToRemove = e.target;
            let todoListContent = todoToRemove.previousElementSibling.innerText;
            let parentElem = todoToRemove.parentElement;
            // console.log(parentElem);


            arr = arr.filter((curElem) => {
                return curElem !== todoListContent.toLowerCase();

            });
            addTodoListLocalStorage(arr);
            parentElem.remove();

        };


        inputTextPush.addEventListener("click", (e) => {
            if (e.target.classList.contains("delete_btn")) {
                removeElem(e);
            }

        });


        inputBtn.addEventListener("click", getData);
