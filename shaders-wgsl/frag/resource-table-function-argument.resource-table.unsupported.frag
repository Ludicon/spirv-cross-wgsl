#version 450

layout(set = 0, binding = 0) uniform texture2D textures[4];
layout(set = 0, binding = 1) uniform sampler samplers[4];

layout(location = 0) flat in uint idx;
layout(location = 0) out vec4 FragColor;

vec4 fetch(texture2D t[4], uint i)
{
	return texelFetch(sampler2D(t[i], samplers[0]), ivec2(0), 0);
}

void main()
{
	FragColor = fetch(textures, idx);
}
