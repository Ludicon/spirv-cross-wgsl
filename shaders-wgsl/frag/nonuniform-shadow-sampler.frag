#version 450
#extension GL_EXT_nonuniform_qualifier : require

layout(set = 0, binding = 0) uniform texture2D uTexture;
layout(set = 0, binding = 1) uniform samplerShadow uSampler;

layout(location = 0) in vec3 vUV;
layout(location = 0) out float FragColor;

void main()
{
	FragColor = texture(nonuniformEXT(sampler2DShadow(uTexture, uSampler)), vUV);
}
