export default function SearchAlgorithms()
{
    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Grid Search</h1>
            <hr className={"mb-4 border-gray-400 border-t-1"}/>

            <ul className="list-disc list-outside pl-5">
                <li>A project for implementing various search algorithms for traversing a 2D grid.</li>
                <li>Given a starting position, the goal is to search for all target cells.</li>
                <li>The grid consists of obstacles and blocked paths.</li>
                <li>The agent can take a step for a cost of 1, or can make jumps to cross obstacles.</li>
                <li>However, the cost of jumps is exponential: f(n) = 2 ^ (n - 1), where n is the size of the jump.</li>
            </ul>

            <br></br>
            <p>The following search algorithms were implemented:</p>
            <ul className="list-disc list-outside pl-5">
                <li>Breadth first search</li>
                <li>Depth first search</li>
                <li>Iterative deepening search</li>
                <li>Dijkstra's</li>
                <li>Greedy search</li>
                <li>A* search</li>
                <li>Bidirectional A* search</li>
            </ul>

            <h2 className="text-2xl font-bold mb-2 mt-4">Problem Visualization</h2>
            <hr className={"mb-3 border-gray-400 border-t-1"}/>

            <ul className="list-disc list-outside pl-5">
                <li>Red is the initial position.</li>
                <li>Green are the targets.</li>
                <li>Gray are the obstacles.</li>
            </ul>

            <br></br>

            <img src="/problem.jpg" alt={"d"}/>
        </div>
    );
}
