enable chromium_experimental_resource_table;


var<private> FragColor : vec4f;
var<private> idx : u32;
var<private> signed_idx : i32;

fn frag_main()
{
    FragColor = textureLoad(getResource<texture_2d<f32>>(idx * 3u + 2u), vec2i(0), 0);
    FragColor += textureLoad(getResource<texture_2d<f32>>(u32(signed_idx) + 3u), vec2i(0), 0);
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
