
    document.getElementById("studentForm").addEventListener("submit", function(e)
    {
      e.preventDefault();

      let name = document.getElementById("name").value;
      let age = document.getElementById("age").value;
      let gender = document.querySelector('input[name="gender"]:checked').value;
      let course = document.getElementById("course").value;
      let email = document.getElementById("email").value;

      let table = document.getElementById("studentTable").getElementsByTagName("tbody")[0];
      let newRow = table.insertRow();

      newRow.insertCell(0).innerText = name;
      newRow.insertCell(1).innerText = age;
      newRow.insertCell(2).innerText = course;
      newRow.insertCell(3).innerText = gender;
      newRow.insertCell(4).innerText = email;

      let actionCell = newRow.insertCell(5);
      let deleteBtn = document.createElement("button");
      deleteBtn.innerHTML = "Delete";
      deleteBtn.classList.add("delete-btn");
      deleteBtn.onclick = function() 
      {
        table.deleteRow(newRow.rowIndex - 1);
      };
      actionCell.appendChild(deleteBtn);

      document.getElementById("studentForm").reset();
    });




