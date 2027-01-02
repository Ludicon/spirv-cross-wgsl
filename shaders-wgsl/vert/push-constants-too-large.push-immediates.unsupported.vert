#version 450

layout(push_constant) uniform PushConstants
{
	mat4 mvp;
	vec4 color;
};

layout(location = 0) in vec4 position;
layout(location = 0) out vec4 v_color;

void main()
{
	gl_Position = mvp * position;
	v_color = color;
}
