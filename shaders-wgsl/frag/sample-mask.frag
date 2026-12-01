#version 450

// gl_SampleMaskIn and gl_SampleMask are signed in GLSL, while WGSL's sample_mask is unsigned.
layout(location = 0) out vec4 FragColor;

void main()
{
	int coverage = gl_SampleMaskIn[0];
	gl_SampleMask[0] = coverage & 5;
	FragColor = vec4(float(coverage));
}
