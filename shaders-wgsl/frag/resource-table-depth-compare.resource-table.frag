#version 450
#extension GL_EXT_nonuniform_qualifier : require
#extension GL_EXT_samplerless_texture_functions : require
layout(set = 0, binding = 1) uniform sampler Sm[];
layout(set = 0, binding = 2) uniform texture2D D[];
layout(push_constant) uniform P { uint a; uint s; } pc;
layout(location = 0) in vec2 uv;
layout(location = 0) out vec4 c;

void main()
{
	c = vec4(texture(sampler2DShadow(D[pc.a], Sm[pc.s + 1u]), vec3(uv, 0.5)));
	c += textureLod(sampler2D(D[pc.a], Sm[pc.s]), uv, 0.0);
}
