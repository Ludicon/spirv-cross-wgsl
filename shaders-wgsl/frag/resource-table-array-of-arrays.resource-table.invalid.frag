#version 450

// Arrays of arrays of resources are not valid in Vulkan, but are flattened into the resource table.
layout(set = 0, binding = 0) uniform texture2D grid[4][3];
layout(set = 0, binding = 1) uniform sampler samplers[2];

layout(location = 0) flat in uint idx;
layout(location = 1) flat in int signed_idx;
layout(location = 0) out vec4 FragColor;

void main()
{
	FragColor = texelFetch(sampler2D(grid[idx][2], samplers[0]), ivec2(0), 0);
	FragColor += texelFetch(sampler2D(grid[1][signed_idx], samplers[1]), ivec2(0), 0);
}
