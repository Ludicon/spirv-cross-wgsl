#version 460

layout(location = 0) out vec4 v;

void main()
{
	v = vec4(float(gl_VertexIndex - gl_BaseVertex), float(gl_InstanceIndex - gl_BaseInstance), float(gl_BaseVertex), float(gl_BaseInstance));
	gl_Position = vec4(0.0);
}
