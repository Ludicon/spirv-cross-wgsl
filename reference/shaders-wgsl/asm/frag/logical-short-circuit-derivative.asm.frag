diagnostic(off, derivative_uniformity);

@group(0) @binding(0) var t : texture_2d<f32>;
@group(0) @binding(16) var t_sampler : sampler;

var<private> k : i32;
var<private> uv : vec2f;
var<private> o : vec4f;

fn frag_main()
{
    let _27 = textureSample(t, t_sampler, uv);
    o = vec4f(select(0.0f, 1.0f, (k != 0) && (_27.x > 0.5f)));
}

struct SPIRV_Cross_Input
{
    @location(0) uv : vec2f,
    @location(1) @interpolate(flat) k : i32,
}

struct SPIRV_Cross_Output
{
    @location(0) o : vec4f,
}

@fragment
fn main(stage_input : SPIRV_Cross_Input) -> SPIRV_Cross_Output
{
    uv = stage_input.uv;
    k = stage_input.k;
    frag_main();
    var stage_output : SPIRV_Cross_Output;
    stage_output.o = o;
    return stage_output;
}
