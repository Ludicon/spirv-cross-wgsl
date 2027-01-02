enable chromium_experimental_resource_table;
diagnostic(off, derivative_uniformity);

struct P
{
    a : u32,
    s : u32,
}

@group(0) @binding(0) var<uniform> pc : P;

var<private> c : vec4f;
var<private> uv : vec2f;

fn frag_main()
{
    let _49 = vec3f(uv, 0.5f);
    c = vec4f(textureSampleCompare(getResource<texture_depth_2d>(pc.a + 2000u), getResource<sampler_comparison>((pc.s + 1u) + 1000u), _49.xy, _49.z));
    c += vec4f(textureSampleLevel(getResource<texture_2d<f32>>(pc.a + 2000u), getResource<sampler>(pc.s + 1000u), uv, 0.0f));
}

struct SPIRV_Cross_Input
{
    @location(0) uv : vec2f,
}

struct SPIRV_Cross_Output
{
    @location(0) c : vec4f,
}

@fragment
fn main(stage_input : SPIRV_Cross_Input) -> SPIRV_Cross_Output
{
    uv = stage_input.uv;
    frag_main();
    var stage_output : SPIRV_Cross_Output;
    stage_output.c = c;
    return stage_output;
}
