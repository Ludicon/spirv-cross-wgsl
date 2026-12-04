#version 450

layout(push_constant) uniform PushConstants
{
	vec3 offset;
	float scale;
	float weights[3];
};

layout(location = 0) in vec4 position;

void main()
{
	gl_Position = vec4(position.xyz * scale * (weights[0] + weights[1] + weights[2]) + offset, 1.0);
}
