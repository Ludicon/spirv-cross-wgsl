var<private> gl_SampleMaskIn : array<u32, 1>;
var<private> gl_SampleMask : array<u32, 1>;

fn frag_main()
{
    let copy_sample_mask = gl_SampleMaskIn;
    gl_SampleMask = copy_sample_mask;
    gl_SampleMask[0u] = gl_SampleMaskIn[0u] & 5u;
}

struct SPIRV_Cross_Input
{
    @builtin(sample_mask) gl_SampleMaskIn : u32,
}

struct SPIRV_Cross_Output
{
    @builtin(sample_mask) gl_SampleMask : u32,
}

@fragment
fn main(stage_input : SPIRV_Cross_Input) -> SPIRV_Cross_Output
{
    gl_SampleMaskIn[0] = stage_input.gl_SampleMaskIn;
    frag_main();
    var stage_output : SPIRV_Cross_Output;
    stage_output.gl_SampleMask = gl_SampleMask[0];
    return stage_output;
}
