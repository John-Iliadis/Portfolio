export default function ProjectileMotionSimulator()
{
    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Next Home</h1>

            <hr className={"mb-1 border-gray-400 border-t-1"}/>
            <ul className="list-disc list-outside pl-5 mt-4">
                <li>Developed a real-estate app for <b>predicting housing market dynamics</b> .</li>
                <li>Processed over <b>2 million real estate records</b>  with Pandas to improve model accuracy and reduce bias.</li>
                <li>Trained a price prediction model using various ML algorithms, <b>achieving 80% accuracy</b>.</li>
                <li>Developed <b>RESTful API</b> endpoints using FastAPI to process property data and serve model predictions</li>
                <li>Built a D3.js dashboard to present dynamic, interactive insights from model predictions.</li>
            </ul>

            <p className={"mt-1"}>GitHub Link: <a className={"text-blue-700 underline"} href="https://github.com/tranducanh2111/housing-market">https://github.com/tranducanh2111/housing-market</a></p>

            <h2 className="text-2xl font-bold mb-2 mt-4">Details</h2>
            <hr className={"mb-4 border-gray-400 border-t-1"}/>

            <ul className="list-disc list-outside pl-5">
                <li><b>React</b> and <b>Tailwind</b> was used for the frontend.</li>
                <li><b>Fast API</b> was used for the backend.</li>
                <li><b>D3.js</b> was used for data visualizations.</li>
                <li><b>Pandas</b> was used for data cleaning and processing.</li>
                <li><b>Scikit-learn</b>  was used for the creation of the prediction model.</li>
            </ul>

            <h2 className="text-2xl font-bold mb-2 mt-4">Preview Video 1</h2>
            <hr className={"mb-3 border-gray-400 border-t-1"}/>
            <video src="/next_home/vid1.mp4" controls autoPlay={true} muted={true}></video>

            <h2 className="text-2xl font-bold mb-2 mt-4">Preview Video 2</h2>
            <hr className={"mb-3 border-gray-400 border-t-1"}/>
            <video src="/next_home/vid2.mp4" controls autoPlay={false} muted={true}></video>
        </div>
    );
}
