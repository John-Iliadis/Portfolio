export default function CloudArchitectureCapstone()
{
    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Cloud Architectures Capstone</h1>

            <hr className={"mb-1 border-gray-400 border-t-1"}/>
            <p className={"mt-2"}>
                A collaborative final project in AWS cloud computing. The purpose of the project was to create a cloud
                architecture based on the client&#39;s business requirements.
            </p>
            
            <h2 className="text-2xl font-bold mb-2 mt-4">Details</h2>
            <hr className={"mb-4 border-gray-400 border-t-1"}/>

            <ul className="list-disc list-outside pl-5">
                <li>Designed a <b>serverless</b>, highly available, multi-region AWS cloud solution for a media startup.</li>
                <li>Built an <b>event-driven</b> pipeline with SNS, SQS, and Lambda to automate media processing and storage.</li>
                <li><b>Optimized performance</b> using DynamoDB with DAX, CloudFront CDN, and Route 53 latency routing.</li>
                <li><b>Ensured reliability</b> via load balancing across 4 AZs, multi-region deployment, and DynamoDB PITR.</li>
            </ul>

            <h2 className="text-2xl font-bold mb-2 mt-4">Architecture</h2>
            <hr className={"mb-3 border-gray-400 border-t-1"}/>

            <img src="/CloudArchitectureDiagram.png" alt={"d"}/>
        </div>
    );
}
