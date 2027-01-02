#version 450

layout(set = 0, binding = 0, rgba8) uniform readonly image2D images[4];

layout(location = 0) flat in uint idx;
layout(location = 0) out vec4 FragColor;

void main()
{
	FragColor = imageLoad(images[idx], ivec2(0));
}
