const ConditionalStatement = () => {

    const age = 19;
    const isAdmin = true;
    const hasPermission = true;


    function Admin(){
        return <h3>This is Admin Panel</h3>
    }

    function User(){
        return <h3>This User Dashboard</h3>
    }

    const isAdminorUser = true;

    const items = [1,2,3,4,5];

    const marks = 78;

    return (
        <>
            <div className="container ">
                <h1>Conditional Statement Example</h1>
                <h3 className="text-danger">Example 1 -Simple if Condition (variable based)</h3>
                <h4>My Age {age}</h4>
                {age >= 18 ? <p>You are an Adult</p> : <p>You Are a Minor</p>}
                <hr />

                <h3 className="text-danger">Example 2 -Show only if condition is true (&& operator) (variable based)</h3>
                {isAdmin && <p>Welcome Admin</p>}
                <hr />
                <h3 className="text-danger">Example 3 -Show Contain Based On Condition</h3>
                {hasPermission == true ? <p className="text-success">Access Is Granted</p> : <p className="text-danger">Access Is Denied</p>}
                <hr />
                <h3 className="text-danger">Example 4 -Render Differen Components based on Conditon</h3>
                {isAdminorUser ? <Admin /> : <User />}
                <hr />
                <h3 className="text-danger">Example 5 -Render only if array has items</h3>
                {items.length > 0 ? (
                    <p>You Have {items.length} items</p>
                ): (<p>No items Found</p>)}
                <hr/>
                <h3 className="text-danger">Example 6 -Using Style Conditional </h3>
                <h3>Makrs Result</h3>
                <p style = {{
                    color: marks >= 35 ? "Green" : "Red",
                    fontSize:30,
                    fontWeight:"bold"

                }}>
                    {marks>35 ? "pass" : "fail"}
                </p>
            </div>
        </>
    );
}

export default ConditionalStatement;
