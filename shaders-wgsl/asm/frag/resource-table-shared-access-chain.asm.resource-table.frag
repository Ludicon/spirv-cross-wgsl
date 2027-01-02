; SPIR-V
; Version: 1.3
; Generator: Khronos Glslang Reference Front End; 11
; Bound: 68
; Schema: 0
               OpCapability Shader
               OpCapability RuntimeDescriptorArray
               OpExtension "SPV_EXT_descriptor_indexing"
          %1 = OpExtInstImport "GLSL.std.450"
               OpMemoryModel Logical GLSL450
               OpEntryPoint Fragment %4 "main" %9 %43
               OpExecutionMode %4 OriginUpperLeft
               OpSource GLSL 450
               OpSourceExtension "GL_EXT_nonuniform_qualifier"
               OpSourceExtension "GL_EXT_samplerless_texture_functions"
               OpName %4 "main"
               OpName %9 "c"
               OpName %13 "D"
               OpName %15 "P"
               OpMemberName %15 0 "a"
               OpMemberName %15 1 "s"
               OpName %17 "pc"
               OpName %29 "Sm"
               OpName %43 "uv"
               OpDecorate %9 Location 0
               OpDecorate %13 Binding 2
               OpDecorate %13 DescriptorSet 0
               OpDecorate %15 Block
               OpMemberDecorate %15 0 Offset 0
               OpMemberDecorate %15 1 Offset 4
               OpDecorate %29 Binding 1
               OpDecorate %29 DescriptorSet 0
               OpDecorate %43 Location 0
          %2 = OpTypeVoid
          %3 = OpTypeFunction %2
          %6 = OpTypeFloat 32
          %7 = OpTypeVector %6 4
          %8 = OpTypePointer Output %7
          %9 = OpVariable %8 Output
         %10 = OpTypeImage %6 2D 0 0 0 1 Unknown
         %11 = OpTypeRuntimeArray %10
         %12 = OpTypePointer UniformConstant %11
         %13 = OpVariable %12 UniformConstant
         %14 = OpTypeInt 32 0
         %15 = OpTypeStruct %14 %14
         %16 = OpTypePointer PushConstant %15
         %17 = OpVariable %16 PushConstant
         %18 = OpTypeInt 32 1
         %19 = OpConstant %18 0
         %20 = OpTypePointer PushConstant %14
         %23 = OpTypePointer UniformConstant %10
         %26 = OpTypeSampler
         %27 = OpTypeRuntimeArray %26
         %28 = OpTypePointer UniformConstant %27
         %29 = OpVariable %28 UniformConstant
         %30 = OpConstant %18 1
         %33 = OpConstant %14 1
         %35 = OpTypePointer UniformConstant %26
         %38 = OpTypeImage %6 2D 1 0 0 1 Unknown
         %39 = OpTypeSampledImage %38
         %41 = OpTypeVector %6 2
         %42 = OpTypePointer Input %41
         %43 = OpVariable %42 Input
         %45 = OpConstant %6 0.5
         %46 = OpTypeVector %6 3
         %61 = OpTypeSampledImage %10
         %64 = OpConstant %6 0
          %4 = OpFunction %2 None %3
          %5 = OpLabel
         %21 = OpAccessChain %20 %17 %19
         %22 = OpLoad %14 %21
         %24 = OpAccessChain %23 %13 %22
         %25 = OpLoad %10 %24
         %31 = OpAccessChain %20 %17 %30
         %32 = OpLoad %14 %31
         %34 = OpIAdd %14 %32 %33
         %36 = OpAccessChain %35 %29 %34
         %37 = OpLoad %26 %36
         %40 = OpSampledImage %39 %25 %37
         %44 = OpLoad %41 %43
         %47 = OpCompositeExtract %6 %44 0
         %48 = OpCompositeExtract %6 %44 1
         %49 = OpCompositeConstruct %46 %47 %48 %45
         %51 = OpImageSampleDrefImplicitLod %6 %40 %49 %45
         %52 = OpCompositeConstruct %7 %51 %51 %51 %51
               OpStore %9 %52
         %56 = OpLoad %10 %24
         %59 = OpAccessChain %35 %29 %32
         %60 = OpLoad %26 %59
         %62 = OpSampledImage %61 %56 %60
         %65 = OpImageSampleExplicitLod %7 %62 %44 Lod %64
         %66 = OpLoad %7 %9
         %67 = OpFAdd %7 %66 %65
               OpStore %9 %67
               OpReturn
               OpFunctionEnd
