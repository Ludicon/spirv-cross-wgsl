enable chromium_experimental_resource_table;
diagnostic(off, derivative_uniformity);

@group(1) @binding(0) var regular : texture_2d<f32>;
@group(1) @binding(1) var regular_sampler : sampler;

var<private> FragColor : vec4f;
var<private> idx : u32;
var<private> signed_idx : i32;

fn frag_main()
{
    FragColor = vec4f(textureSample(getResource<texture_2d<f32>>(idx), getResource<sampler>(u32(signed_idx) + 1000u), vec2f(0.5f)));
    let _58 = idx + 1u;
    FragColor += vec4f(textureSampleCompare(getResource<texture_depth_2d>(_58), getResource<sampler_comparison>(_58 + 1000u), vec3f(0.5f).xy, 0.5f));
    FragColor += textureLoad(getResource<texture_2d<f32>>(signed_idx), vec2i(0), 0);
    FragColor += textureLoad(getResource<texture_2d_array<f32>>(idx + 2000u), vec3i(0, 0, 2).xy, vec3i(0, 0, 2).z, 0);
    FragColor += textureSample(getResource<texture_2d_array<f32>>(u32(signed_idx) + 2000u), getResource<sampler>(1002u), vec3f(0.5f, 0.5f, 1.0f).xy, i32(round(vec3f(0.5f, 0.5f, 1.0f).z)));
    FragColor += textureSample(getResource<texture_cube<f32>>(idx), getResource<sampler>(idx + 1000u), vec3f(1.0f));
    FragColor += textureSample(regular, regular_sampler, vec2f(0.5f));
}

struct SPIRV_Cross_Input
{
    @location(0) @interpolate(flat) idx : u32,
    @location(1) @interpolate(flat) signed_idx : i32,
}

struct SPIRV_Cross_Output
{
    @location(0) FragColor : vec4f,
}

@fragment
fn main(stage_input : SPIRV_Cross_Input) -> SPIRV_Cross_Output
{
    idx = stage_input.idx;
    signed_idx = stage_input.signed_idx;
    frag_main();
    var stage_output : SPIRV_Cross_Output;
    stage_output.FragColor = FragColor;
    return stage_output;
}
