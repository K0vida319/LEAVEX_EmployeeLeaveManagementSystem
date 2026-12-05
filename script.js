function leaveApplication()
{
    var employeeName = prompt("Enter Employee Name: ");
            
    if(employeeName==null || employeeName.trim()=='') {
        alert("Employee Name is Required!");
        return
    }
            
    var employeeId = prompt("Enter Employee Id: ");

    if(employeeId==null || employeeId.trim()=='') {
        alert("Employee Id is Required!");
        return
    }

    var department = prompt("Enter Department: ");

    if(department==null || department.trim()=='') {
        alert("Department is Required!");
        return
    }
            
    var leaveType = Number(prompt("Select Leave Type: \n 1. Casual Leave \n 2. Sick Leave \n 3. Personal Leave"));
    
    if(isNaN(leaveType))
    {
        alert("Leave request cancelled!");
        return;
    }
    
    if(leaveType<1 || leaveType>3){
        alert("Invalid Leave Type!");
        return;
    }
                
    leaveType = leaveType==1 ? "Casual Leave" : leaveType==2 ? "Sick Leave" : "Personal Leave";
    var numberOfLeaves = prompt("Enter Number of Leave Days: ");

    if(isNaN(numberOfLeaves) || numberOfLeaves=='')
    {
        alert("Please enter valid Leave days!");
        return;
    }
    if(numberOfLeaves==null){
        alert("Leave request cancelled!");
        return;
    }
    
    alert(" Employe employeeName: "+employeeName+" \n Employee ID: "+employeeId+" \n Department: "+department+" \n Leave Type: "+leaveType+" \n Leave Days: "+numberOfLeaves);
    
    var isConfirmLeaveRequest =  confirm("Do you want to submit your leave request?");
    
    if(!isConfirmLeaveRequest)
    {
        alert("Leave Request Cancelled!");
        return;
    }

    isConfirmLeaveRequest = confirm("Manager: Do you want to approve this leave ?");
    if(!isConfirmLeaveRequest)
    {
        alert("Leave Request Rejected!");
        document.getElementById("leaveStatus").innerHTML = "<p> Leave Request Rejected!</p>";  
        return;
    }

    alert("Leave Approved Successfully!");
    document.getElementById("leaveStatus").outerHTML = "<p class='lh-lg text-center'> "+
    "Employee Name: "+employeeName+"<br>"+
    "Employee ID: "+employeeId+"<br>"+
    "Department :"+department+"<br>"+
    "Leave type: "+leaveType+"<br>"+
    "Leave Days: "+numberOfLeaves+"<br>"+
    "<p class='fw-bold text-dark fs-4'> Leave Approved Successfully! </p>"+
    "</p>";  
}