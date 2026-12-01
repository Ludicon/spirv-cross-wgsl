var<private> gl_SampleMaskIn : array<i32, 1>;
var<private> gl_SampleMask : array<i32, 1>;
var<private> FragColor : vec4f;

fn frag_main()
{
    let coverage = gl_SampleMaskIn[0];
    gl_SampleMask[0] = coverage & 5;
    FragColor = vec4f(f32(coverage));
}

struct SPIRV_Cross_Input
{
    @builtin(sample_mask) gl_SampleMaskIn : u32,
}

struct SPIRV_Cross_Output
{
    @location(0) FragColor : vec4f,
    @builtin(sample_mask) gl_SampleMask : u32,
}

@fragment
fn main(stage_input : SPIRV_Cross_Input) -> SPIRV_Cross_Output
{
    gl_SampleMaskIn[0] = i32(stage_input.gl_SampleMaskIn);
    frag_main();
    var stage_output : SPIRV_Cross_Output;
    stage_output.FragColor = FragColor;
    stage_output.gl_SampleMask = u32(gl_SampleMask[0]);
    return stage_output;
}
