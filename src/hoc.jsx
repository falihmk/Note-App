function HOC(OriginalComponent) {

    return function NewComponent() {
        return (
            <div style={{ backgroundColor: "lightblue", padding: "20px" }}>
                <h1>Welcome to React</h1>

                <OriginalComponent />
            </div>
        );
    };
}

export default HOC;