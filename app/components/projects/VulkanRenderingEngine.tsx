
export default function VulkanRenderingEngine()
{
    return (
        <div>
            {/* Header */}
            <h1 className="text-3xl font-bold mb-4">Vulkan Rendering Engine</h1>

            <hr className="mb-1 border-gray-400 border-t-1"/>

            <p className="mt-4 mb-1">
                A 3D graphics rendering engine made with C++20 using the Vulkan API.
                It implements numerous advanced rendering techniques, optimization
                techniques, and a GUI scene editor.
            </p>

            <p>
                GitHub Link:{" "}
                <a
                    className="text-blue-700 underline"
                    href="https://github.com/John-Iliadis/VulkanRenderingEngine"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    https://github.com/John-Iliadis/VulkanRenderingEngine
                </a>
            </p>

            {/* Preview Images */}
            <h2 className="text-2xl font-bold mb-2 mt-8">
                Preview Images
            </h2>

            <hr className="mb-4 border-gray-400 border-t-1"/>

            <div className="space-y-6">

                <div>
                    <h3 className="text-xl font-bold mb-2">
                        Physically Based Rendering + Image Based Lighting
                    </h3>
                    <img
                        src="/vulkan_rendering_engine/IBL2_gizmo_bloom.png"
                        alt="Physically based rendering with image based lighting"
                        className="w-full h-auto rounded"
                    />
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-2">
                        Bloom
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                        <img
                            src="/vulkan_rendering_engine/bloom1.png"
                            alt="Bloom effect example 1"
                            className="w-full h-auto rounded"
                        />
                    </div>
                    <br/>
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                        <img
                            src="/vulkan_rendering_engine/bloom2.png"
                            alt="Bloom effect example 2"
                            className="w-full h-auto rounded"
                        />
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-2">
                        Screen Space Ambient Occlusion (SSAO)
                    </h3>
                    <img
                        src="/vulkan_rendering_engine/ssao.png"
                        alt="Screen space ambient occlusion"
                        className="w-full h-auto rounded"
                    />
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-2">
                        Shadow Mapping
                    </h3>
                    <img
                        src="/vulkan_rendering_engine/shadow_mapping.png"
                        alt="Shadow mapping"
                        className="w-full h-auto rounded"
                    />
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-2">
                        Wireframe Rendering
                    </h3>
                    <img
                        src="/vulkan_rendering_engine/wireframe.png"
                        alt="Wireframe rendering"
                        className="w-full h-auto rounded"
                    />
                </div>
            </div>

            {/* Features */}
            <h2 className="text-2xl font-bold mb-2 mt-8">
                Features
            </h2>

            <hr className="mb-1 border-gray-400 border-t-1"/>

            <p className="mt-4">
                Implementation of a variety of rendering techniques:
            </p>

            <ul className="list-disc list-inside pl-5">
                <li>Physically based rendering using the metallic workflow</li>
                <li>Image based lighting</li>
                <li>Bloom</li>
                <li>Screen space ambient occlusion (SSAO)</li>
                <li>Cascaded shadow mapping</li>
                <li>Omnidirectional shadow mapping</li>
                <li>Spot shadow mapping</li>
                <li>Wireframe rendering</li>
                <li>Skybox</li>
                <li>MSAA</li>
                <li>HDR</li>
            </ul>

            <p className="mt-4">
                Optimization techniques:
            </p>

            <ul className="list-disc list-inside pl-5">
                <li>Compute based light culling</li>
                <li>Instanced rendering</li>
                <li>Asynchronous asset loading</li>
                <li>Face culling</li>
                <li>Depth prepass + early depth test</li>
                <li>Precompiled headers</li>
            </ul>

            <p className="mt-4">
                Scene editor:
            </p>

            <ul className="list-disc list-inside pl-5">
                <li>Functionality:</li>
                <ul className="list-disc list-inside pl-5">
                    <li>Hierarchical node graph</li>
                    <li>Window docking</li>
                    <li>Drag & drop</li>
                    <li>Import file dialogs</li>
                    <li>Node copy-pasting, duplicating, renaming, and deleting</li>
                    <li>Asset inspection and customization</li>
                </ul>
                <li>Infinite grid</li>
                <li>Transform gizmos</li>
                <li>Coordinate system gizmo</li>
                <li>World space light icons</li>
                <li>Camera with view and first person modes</li>
            </ul>
        </div>
    );
}
