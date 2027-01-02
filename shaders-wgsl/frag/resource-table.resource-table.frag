#version 450
#extension GL_EXT_nonuniform_qualifier : require

layout(set = 0, binding = 0) uniform texture2D textures[];
layout(set = 0, binding = 1) uniform sampler samplers[];
layout(set = 0, binding = 2) uniform texture2DArray layers[];
layout(set = 0, binding = 3) uniform textureCube cubes[];
layout(set = 1, binding = 0) uniform texture2D regular;
layout(set = 1, binding = 1) uniform sampler regular_sampler;

layout(location = 0) flat in uint idx;
layout(location = 1) flat in int signed_idx;
layout(location = 0) out vec4 FragColor;

vec4 sample_layer(texture2DArray t, sampler s)
{
	return texture(sampler2DArray(t, s), vec3(0.5, 0.5, 1.0));
}

void main()
{
	// The same sampler array holds regular and comparison samplers.
	FragColor = texture(nonuniformEXT(sampler2D(textures[idx], samplers[signed_idx])), vec2(0.5));
	FragColor += texture(sampler2DShadow(textures[idx + 1u], samplers[idx + 1u]), vec3(0.5));
	FragColor += texelFetch(sampler2D(textures[signed_idx], samplers[0]), ivec2(0), 0);
	FragColor += texelFetch(sampler2DArray(layers[idx], samplers[0]), ivec3(0, 0, 2), 0);
	FragColor += sample_layer(layers[signed_idx], samplers[2]);
	FragColor += texture(samplerCube(cubes[idx], samplers[idx]), vec3(1.0));
	FragColor += texture(sampler2D(regular, regular_sampler), vec2(0.5));
}
