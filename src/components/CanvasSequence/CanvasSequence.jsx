import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CanvasSequence.css';

gsap.registerPlugin(ScrollTrigger);

const CanvasSequence = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const openerRef = useRef(null);

    // SVG Reveal Refs
    const svgContainerRef = useRef(null);
    const svg2Ref = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");

        // Set canvas size
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            render();
        };

        window.addEventListener("resize", handleResize);

        const frameCount = 335;
        const images = [];
        const imageSeq = { frame: 0 };

        // Image URLs provided by user
        const files = (index) => {
            const data = `
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215347/scene00001_qoq9ao.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215348/scene00002_mtguxw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215353/scene00003_iwglxd.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215353/scene00004_ovsbxd.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215360/scene00005_n4ks4i.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215360/scene00006_gegme8.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215352/scene00007_vybuw6.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215356/scene00008_zmzyn7.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215362/scene00009_iosajn.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215361/scene00010_qwqxmd.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215363/scene00011_pc4fni.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215361/scene00012_feevcp.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215374/scene00013_tzqxft.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215377/scene00014_idjgvw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215365/scene00015_ez86e6.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215375/scene00016_rqwzo3.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215374/scene00017_jffpjd.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215377/scene00018_gnxrp5.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215372/scene00019_sy61m0.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215378/scene00020_ilbdrf.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215387/scene00021_atulcw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215388/scene00022_fywws7.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215380/scene00023_uxoyi9.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215392/scene00024_dagfz6.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215388/scene00025_ky4ld8.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215388/scene00026_z2ebzd.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215384/scene00027_tbwr1f.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215392/scene00028_qd158i.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215394/scene00029_jnzfje.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215396/scene00030_keipzo.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215399/scene00031_f40uft.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215397/scene00032_s31vg2.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215397/scene00033_xeog6n.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215399/scene00034_b23cnn.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215398/scene00035_lg97fb.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215402/scene00036_hzunxx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215403/scene00037_bxgwv0.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215402/scene00038_brspyk.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215403/scene00039_op76kx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215404/scene00040_zodymu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215406/scene00041_gvub3r.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215405/scene00042_tdscqk.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215408/scene00043_cdes4v.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215407/scene00044_s3ftfn.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215411/scene00045_m8q3nb.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215408/scene00046_tkdjxy.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215414/scene00047_vlpxfw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215411/scene00048_sozp0o.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215412/scene00049_lc5s1m.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215410/scene00050_tvpbke.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215414/scene00051_mvly3w.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215413/scene00052_cwgkdl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215416/scene00053_gfrdwr.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215416/scene00054_qiimhp.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215418/scene00055_ssgqpc.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215416/scene00056_y5pufx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215419/scene00057_dxzrct.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215420/scene00058_feeypt.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215420/scene00059_emrwtl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215421/scene00060_ssjctl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215420/scene00061_x7dpdc.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215420/scene00062_apc8r8.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215421/scene00063_vtxfri.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215423/scene00064_utghpc.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215426/scene00065_renvgv.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215422/scene00066_x44prw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215425/scene00067_stfji5.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215424/scene00068_kqita7.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215425/scene00069_dlpxne.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215426/scene00070_pgqexs.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215430/scene00071_sd9dop.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215427/scene00072_wp8vhs.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215430/scene00073_g60acq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215430/scene00074_ejtxk0.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215431/scene00075_padqbt.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215433/scene00076_lss71n.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215429/scene00077_pfuigq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215431/scene00078_esgrem.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215432/scene00079_crx8q2.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215431/scene00080_wxcjhw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215432/scene00081_d2npmf.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215432/scene00082_unt5hd.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215433/scene00083_y79e4q.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215434/scene00084_bj14cr.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215434/scene00085_l9us1z.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215435/scene00086_vlazgn.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215435/scene00087_poopvw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215436/scene00088_h46j5o.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215437/scene00089_nh1hjs.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215438/scene00090_chi478.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215437/scene00091_z33fw1.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215440/scene00092_abx8oj.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215437/scene00093_rzyg0k.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215440/scene00094_zcf8jv.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215441/scene00095_yqtdou.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215444/scene00096_t4pjjy.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215441/scene00097_fqevte.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215447/scene00098_qtipzf.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215445/scene00099_wznnhf.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215446/scene00100_rh07nd.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215445/scene00101_q2ag6r.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215442/scene00102_jxq7hf.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215448/scene00103_lpl1wu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215448/scene00104_lqbjvq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215446/scene00105_n2ptda.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215446/scene00106_hydltp.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215448/scene00107_kgfxnj.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215449/scene00108_lqysot.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215448/scene00109_d9lbju.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215448/scene00110_gjzdrz.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215448/scene00111_goej3n.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215449/scene00112_ycuqwn.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215449/scene00113_i6sgk5.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215450/scene00114_qos1rz.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215451/scene00115_uvlmqg.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215450/scene00116_lowk5h.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215466/scene00117_htkcmw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215465/scene00118_bgdlto.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215497/scene00119_weuebv.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215497/scene00120_iziusn.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215497/scene00121_bqnfw1.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215498/scene00122_y8chqm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215498/scene00123_cpvqkj.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215499/scene00124_ten3mg.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215499/scene00125_vpexnm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215514/scene00126_gbqtvn.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215514/scene00127_f72d2j.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215513/scene00128_ur6ctx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215513/scene00129_evw62t.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215518/scene00130_cy4ayn.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215519/scene00131_kc4ji4.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215516/scene00132_ciigzt.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215521/scene00133_hhtduk.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215517/scene00134_axf9y9.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215539/scene00135_ydhzyp.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215538/scene00136_h38qaa.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215538/scene00137_mwzfm7.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215539/scene00138_zvl4ah.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215538/scene00139_tkxto5.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215538/scene00140_fqjzrf.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215542/scene00141_taagaf.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215543/scene00142_av1et9.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215541/scene00143_gshfcq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215543/scene00144_n13cx2.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215545/scene00145_svcusc.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215545/scene00146_fp0pwm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215544/scene00147_xjknsu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215547/scene00148_vgh9ul.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215547/scene00149_ppyv4k.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215581/scene00150_w2eeaq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215581/scene00151_oe8ilr.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215580/scene00152_k7crgq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215584/scene00153_esplls.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215579/scene00154_fr0iqo.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215579/scene00155_pda5om.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215580/scene00156_yatfbt.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215582/scene00157_sadmdc.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215582/scene00158_qk9h3h.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215582/scene00159_oe7onz.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215583/scene00160_yw1cql.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215583/scene00161_bifmri.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215584/scene00162_mxpbia.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215584/scene00163_qitfry.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215587/scene00164_uelejl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215599/scene00165_phegjb.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215629/scene00166_nwzg6d.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215637/scene00167_ldkbp1.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215637/scene00168_e8morb.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215633/scene00169_n7nk7h.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215633/scene00170_ec8bey.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215634/scene00171_oyxrlx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215634/scene00172_iu4b4h.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215636/scene00173_ju0dn8.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215637/scene00174_lp2bvc.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215637/scene00175_jzaraw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215637/scene00176_nlnlob.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215639/scene00177_grj3mo.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215640/scene00178_mqg7go.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215640/scene00179_jqos9e.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215641/scene00180_nskq5l.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215644/scene00181_vtkul2.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215648/scene00182_inxbwx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215641/scene00183_vwijic.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215644/scene00184_fpflor.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215717/scene00185_fcsriq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215721/scene00186_tujk4n.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215728/scene00187_o38lxw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215727/scene00188_orltrl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215734/scene00189_j9jstl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215726/scene00190_mw9otx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215721/scene00191_xdyq87.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215731/scene00192_jng43k.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215726/scene00193_ay8hnr.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215731/scene00194_jezqnu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215730/scene00195_c3nua3.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215733/scene00196_ggie2q.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215738/scene00197_lx8mjb.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215736/scene00198_flko7m.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215735/scene00199_yuobjo.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215738/scene00200_m7bsg3.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215739/scene00201_svq0rb.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215741/scene00202_jv937n.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215738/scene00203_bztehk.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215788/scene00204_wosyw1.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215787/scene00205_dj1uk2.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215790/scene00206_asskzl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215785/scene00207_o9dajh.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215793/scene00208_w9ijvt.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215790/scene00209_ozk6mw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215788/scene00210_mtyy1t.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215794/scene00211_pqtkpy.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215797/scene00212_xe2xdy.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215791/scene00213_dkijtd.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215794/scene00214_aw2wqe.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215796/scene00215_jtucoq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215795/scene00216_odxvce.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215801/scene00217_copb0g.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215800/scene00218_clvwlh.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215807/scene00219_yxkqhb.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215800/scene00220_vtynuj.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215800/scene00221_lgv5ov.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215803/scene00222_ybdnpu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215804/scene00223_zv4cmi.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215803/scene00224_fdm2kg.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215803/scene00225_dsky0d.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215807/scene00226_x8tu7d.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215808/scene00227_xde3gz.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215806/scene00228_zdijvm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215807/scene00229_kpmi3t.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215808/scene00230_amvdu0.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215808/scene00231_lrrhxh.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215812/scene00232_kybago.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215812/scene00233_nmhonh.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215814/scene00234_amwgly.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215815/scene00235_kmal9v.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215817/scene00236_gf4u5d.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215813/scene00237_ohsbm9.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215901/scene00238_suajct.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215902/scene00239_kr6mir.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215904/scene00240_lnafez.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215902/scene00241_azdglx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215906/scene00242_rhhpvm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215906/scene00243_atwu4d.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215905/scene00244_ius6os.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215910/scene00245_vtmbjl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215916/scene00246_sx2ebx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215917/scene00247_zcftpv.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215914/scene00248_pjycof.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215915/scene00249_kpivm5.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215916/scene00250_dwn3lm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215919/scene00251_j5vkyc.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215926/scene00252_wtv5hu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215924/scene00253_zggyt1.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215929/scene00254_oclv8g.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215926/scene00255_qu6ry6.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215927/scene00256_t1t5v7.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215927/scene00257_zchwfr.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215926/scene00258_yj6ee6.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215928/scene00259_ztym3m.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215928/scene00260_eo8s63.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215928/scene00261_sf45vo.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215929/scene00262_ysulch.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215930/scene00263_cemccj.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770215929/scene00264_ciprop.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216020/scene00265_akyltu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216023/scene00266_vgv19c.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216034/scene00267_hov9ks.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216025/scene00268_yf0wcs.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216029/scene00269_lf7o8d.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216027/scene00270_vmilxl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216037/scene00271_a4ab8d.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216032/scene00272_kqe5kx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216033/scene00273_q2fyvo.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216029/scene00274_wmzqgg.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216031/scene00275_fpxyyx.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216033/scene00276_zevvbw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216035/scene00277_ahzkw6.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216037/scene00278_pu82yw.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216040/scene00279_ijr3qf.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216040/scene00280_g52xay.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216037/scene00281_jljxmv.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216039/scene00282_lvvlue.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216040/scene00283_wm0inl.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216042/scene00284_peyzgi.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216041/scene00285_qipvkz.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216041/scene00286_lj6rfi.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216135/scene00287_e4faca.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216135/scene00288_avixts.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216138/scene00289_xosadm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216138/scene00290_yicpwe.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216148/scene00291_mdpygm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216171/scene00292_mhmjjm.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216174/scene00293_yuxdhb.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216177/scene00294_d46sm5.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216178/scene00295_wselbk.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216182/scene00296_macsee.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216206/scene00297_wrbdcr.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216210/scene00298_cuuzj7.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216212/scene00299_drcsrk.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216219/scene00300_qoftyu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216216/scene00301_swzw1h.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216248/scene00302_h1imb1.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216246/scene00303_gyjj05.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216252/scene00304_foypom.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216253/scene00305_oezv0o.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216253/scene00306_xs2jr7.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216290/scene00307_th11w1.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216290/scene00308_zuy0ae.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216289/scene00309_qsgpa0.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216296/scene00310_v7rnac.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216289/scene00311_l3c1th.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216287/scene00312_pra5cr.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216288/scene00313_hzvxxk.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216289/scene00314_iksvht.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216290/scene00315_cqeryq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216291/scene00316_fpnpib.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216293/scene00317_gr79ir.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216294/scene00318_miuycp.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216294/scene00319_ankv3v.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216295/scene00320_pgv1uq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216296/scene00321_ghs9mu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216300/scene00322_qag5ej.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216397/scene00323_civr6j.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216396/scene00324_ex8y8y.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216399/scene00325_vfh9zu.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216404/scene00326_a5ezdr.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216401/scene00327_ch0nfp.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216405/scene00328_wcybff.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216466/scene00329_oqdgqc.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216465/scene00330_zoluif.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216463/scene00331_fryyeq.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216464/scene00332_czxnix.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216468/scene00333_fcph2a.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216466/scene00334_dle5tk.png
https://res.cloudinary.com/dzwe1qymu/image/upload/v1770216468/scene00335_xubyyg.png
`
            const urls = data.trim().split("\n"); // Trim to remove leading/trailing newlines for accurate indexing
            const url = urls[index];
            if (!url) return "";

            // Add f_auto,q_auto for optimization
            return url.trim().replace("/upload/", "/upload/f_auto,q_auto/");
        }

        // --- OPTIMIZED BATCH LOADING ---
        const loadBatch = (startIndex, endIndex) => {
            for (let i = startIndex; i < endIndex; i++) {
                if (i >= frameCount) break;
                const img = new Image();
                img.src = files(i);
                images[i] = img; // Use direct assignment to maintain index order
            }
        };

        // 1. Load the first 50 frames IMMEDIATELY to prevent delay when reaching the section
        loadBatch(0, 50);

        // 2. Load the remaining frames shortly after in a non-blocking way
        setTimeout(() => {
            loadBatch(50, frameCount);
        }, 100);

        const render = () => {
            if (images[imageSeq.frame]) {
                const img = images[imageSeq.frame];
                // Check if image is loaded
                if (!img.complete) return;

                const hRatio = canvas.width / img.width;
                const vRatio = canvas.height / img.height;
                const ratio = Math.max(hRatio, vRatio);
                const centerShift_x = (canvas.width - img.width * ratio) / 2;
                const centerShift_y = (canvas.height - img.height * ratio) / 2;
                context.clearRect(0, 0, canvas.width, canvas.height);
                context.drawImage(img, 0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
            }
        };

        images[0].onload = render;
        // Also try rendering immediately if cached
        if (images[0].complete) render();

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=1000%", // Further reduced for snappier feel
                scrub: 1, // Smooth scrubbing
                pin: true,
            }
        });

        // --- STAGE 1: Image Sequence + Text Typing (0% - 30%) ---
        // We will define this AFTER calculating the text duration


        const headingText = "Hamza Bin Nasir";
        const strings = [
            "a Freelancer",
            "a Full Stack Developer",
            "a Mobile App Developer",
            "a UI/UX Designer",
            "an n8n Automation Expert"
        ];

        // Clear initial text
        const h1 = textRef.current.querySelector("h1");
        const h2 = textRef.current.querySelector("h2");

        h1.innerText = "";
        h2.innerText = "";

        // Helper to animate text typing
        const typeText = (element, text, start, duration) => {
            const obj = { len: 0 };
            tl.to(obj, {
                len: text.length,
                duration: duration,
                ease: "none",
                onUpdate: () => {
                    element.innerText = text.substring(0, Math.round(obj.len));
                }
            }, start);
        };

        // Helper to clear text (reverse typing or just clear)
        // const clearText = (element, start, duration) => {
        //     const currentText = element.innerText;
        //     const obj = { len: currentText.length };
        //     tl.to(obj, {
        //         len: 0,
        //         duration: duration,
        //         ease: "none",
        //         onUpdate: () => {
        //             element.innerText = currentText.substring(0, Math.round(obj.len));
        //         }
        //     }, start);
        // };

        let currentTime = 0;

        // 1. Type Heading
        typeText(h1, headingText, currentTime, 1.0);
        currentTime += 1.0;

        // Hold Heading briefly
        currentTime += 0.5;

        // Hide Heading
        tl.to(h1, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, currentTime);
        currentTime += 0.5;

        // 2. Cycle through strings
        // Increase container visibility duration

        strings.forEach((str, index) => {
            // Reset h2 opacity if it was hidden (though we use text clearing usually, let's ensure opacity is 1)
            if (index === 0) {
                tl.set(h2, { opacity: 1 }, currentTime);
            }

            // Type String
            typeText(h2, str, currentTime, 1.0);
            currentTime += 1.0;

            // Hold
            currentTime += 0.8;

            // Fade out or Clear? Let's Fade out distinct strings as they are "Instead of"
            // The previous logic faded out. Let's fade out to keep it consistent and smooth.

            tl.to(h2, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, currentTime);
            currentTime += 0.5;

            // Prepare for next (reset opacity and clear text immediately after fade)
            if (index < strings.length - 1) {
                tl.set(h2, { opacity: 1, innerText: "" }, currentTime);
            }
        });

        // Update Image Sequence Duration to match the total text duration
        // The image sequence was set at time 0. We need to update its duration.
        // We can't update the previous tween easily, so let's just make sure we set it correctly initially.
        // We will move the imageSeq tween definition AFTER we calculate time? 
        // Or just hardcode a safe duration or use the calculated `currentTime`.
        // Let's modify the imageSeq tween to use `currentTime` as duration.


        // Create the image sequence tween with the calculated duration
        tl.to(imageSeq, {
            frame: frameCount - 1,
            snap: "frame",
            ease: "none",
            onUpdate: render,
            duration: currentTime // Syncs with text
        }, 0);

        // --- STAGE 2: SVG Reveal (30% - 70%) ---
        // Transition: Fade out Canvas/Text, Fade in SVG Container
        tl.to([canvasRef.current, textRef.current], {
            opacity: 0,
            duration: 1
        }, currentTime);

        tl.to(svgContainerRef.current, {
            opacity: 1,
            duration: 1
        }, currentTime);

        // SVG Animation
        // Reveal 1


        // Reveal 2 (Reveals the Text Opener)
        tl.to(svg2Ref.current, { maskSize: "300%", duration: 1.5, ease: "power2.inOut" }, "reveal2");
        // No img2Ref animation needed as content is now the opener

        // --- STAGE 3: Text Opener (70% - 100%) ---
        // Opener Animation triggers AFTER reveal2 is complete
        const openerStart = "openerStart";
        tl.addLabel(openerStart); // This adds label at the end of previous animations (reveal2)

        // Move top up
        tl.to(".opener-top", {
            top: "-50%",
            duration: 2,
            ease: "power2.inOut"
        }, openerStart);

        // Move bottom down
        tl.to(".opener-bottom", {
            bottom: "-50%",
            duration: 2,
            ease: "power2.inOut"
        }, openerStart);

        // Move head1 up
        tl.to("#opener-head1", {
            top: "120%",
            duration: 2,
            ease: "power2.inOut"
        }, openerStart);

        // Move head2 down
        tl.to("#opener-head2", {
            bottom: "-80%",
            duration: 2,
            ease: "power2.inOut"
        }, openerStart);

        // Reveal center text (move up from bottom)
        tl.from(".opener-center h1", {
            y: 400,
            duration: 2,
            ease: "power2.out"
        }, openerStart);

        return () => {
            window.removeEventListener("resize", handleResize);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div id="canvas-sequence-container" ref={containerRef}>
            <canvas ref={canvasRef}></canvas>
            <div className="canvas-text-overlay" ref={textRef}>
                <h1>Hamza Bin Nasir</h1>
                {/* eslint-disable-next-line jsx-a11y/heading-has-content */}
                <h2></h2>
            </div>

            {/* SVG Reveal Effect */}
            <div className="svg-reveal-container" ref={svgContainerRef}>
                <div className="svg2" ref={svg2Ref}>
                    {/* Replaced img2 with Text Opener */}
                    <div className="text-opener-container" ref={openerRef} style={{ opacity: 1, pointerEvents: 'all' }}>
                        <div className="opener-center">
                            <h1>
                                <span>Craft</span> isn’t what you make— <br />
                                it’s how <span>professionally</span> <br />
                                you make it.
                            </h1>
                        </div>

                        <div className="opener-top">
                            <h1 className="opener-head" id="opener-head1">Inspire</h1>
                        </div>
                        <div className="opener-bottom">
                            <h1 className="opener-head" id="opener-head2">Inspire</h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CanvasSequence;