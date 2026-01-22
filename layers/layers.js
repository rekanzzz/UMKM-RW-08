var wms_layers = [];


        var lyr_GoogleSatelliteTerbaru_0 = new ol.layer.Tile({
            'title': 'Google Satellite Terbaru',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x} '
            })
        });
var format_JalanDisolve_RW08_1 = new ol.format.GeoJSON();
var features_JalanDisolve_RW08_1 = format_JalanDisolve_RW08_1.readFeatures(json_JalanDisolve_RW08_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDisolve_RW08_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDisolve_RW08_1.addFeatures(features_JalanDisolve_RW08_1);
var lyr_JalanDisolve_RW08_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDisolve_RW08_1, 
                style: style_JalanDisolve_RW08_1,
                popuplayertitle: 'Jalan Disolve_RW08',
                interactive: true,
                title: '<img src="styles/legend/JalanDisolve_RW08_1.png" /> Jalan Disolve_RW08'
            });
var format_JaringanJalanFiks_2 = new ol.format.GeoJSON();
var features_JaringanJalanFiks_2 = format_JaringanJalanFiks_2.readFeatures(json_JaringanJalanFiks_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalanFiks_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalanFiks_2.addFeatures(features_JaringanJalanFiks_2);
var lyr_JaringanJalanFiks_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalanFiks_2, 
                style: style_JaringanJalanFiks_2,
                popuplayertitle: 'Jaringan Jalan Fiks',
                interactive: true,
    title: 'Jaringan Jalan Fiks<br />\
    <img src="styles/legend/JaringanJalanFiks_2_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/JaringanJalanFiks_2_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/JaringanJalanFiks_2_2.png" /> Jalan Lain<br />\
    <img src="styles/legend/JaringanJalanFiks_2_3.png" /> Jalan Lokal<br />' });
var format_Sungai_3 = new ol.format.GeoJSON();
var features_Sungai_3 = format_Sungai_3.readFeatures(json_Sungai_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_3.addFeatures(features_Sungai_3);
var lyr_Sungai_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_3, 
                style: style_Sungai_3,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_3.png" /> Sungai'
            });
var format_PersebaranUMKM_4 = new ol.format.GeoJSON();
var features_PersebaranUMKM_4 = format_PersebaranUMKM_4.readFeatures(json_PersebaranUMKM_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PersebaranUMKM_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PersebaranUMKM_4.addFeatures(features_PersebaranUMKM_4);
var lyr_PersebaranUMKM_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PersebaranUMKM_4, 
                style: style_PersebaranUMKM_4,
                popuplayertitle: 'Persebaran UMKM',
                interactive: true,
                title: '<img src="styles/legend/PersebaranUMKM_4.png" /> Persebaran UMKM'
            });
var format_Linescopy_5 = new ol.format.GeoJSON();
var features_Linescopy_5 = format_Linescopy_5.readFeatures(json_Linescopy_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Linescopy_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Linescopy_5.addFeatures(features_Linescopy_5);
var lyr_Linescopy_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Linescopy_5, 
                style: style_Linescopy_5,
                popuplayertitle: 'Lines copy',
                interactive: true,
                title: '<img src="styles/legend/Linescopy_5.png" /> Lines copy'
            });
var format_Lines_6 = new ol.format.GeoJSON();
var features_Lines_6 = format_Lines_6.readFeatures(json_Lines_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lines_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lines_6.addFeatures(features_Lines_6);
var lyr_Lines_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lines_6, 
                style: style_Lines_6,
                popuplayertitle: 'Lines',
                interactive: true,
                title: '<img src="styles/legend/Lines_6.png" /> Lines'
            });
var format_Linescopy_7 = new ol.format.GeoJSON();
var features_Linescopy_7 = format_Linescopy_7.readFeatures(json_Linescopy_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Linescopy_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Linescopy_7.addFeatures(features_Linescopy_7);
var lyr_Linescopy_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Linescopy_7, 
                style: style_Linescopy_7,
                popuplayertitle: 'Lines copy',
                interactive: true,
                title: '<img src="styles/legend/Linescopy_7.png" /> Lines copy'
            });
var format_Lines_8 = new ol.format.GeoJSON();
var features_Lines_8 = format_Lines_8.readFeatures(json_Lines_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lines_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lines_8.addFeatures(features_Lines_8);
var lyr_Lines_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lines_8, 
                style: style_Lines_8,
                popuplayertitle: 'Lines',
                interactive: true,
                title: '<img src="styles/legend/Lines_8.png" /> Lines'
            });
var format_adm_semarang_bts_rw_330020220720082500_9 = new ol.format.GeoJSON();
var features_adm_semarang_bts_rw_330020220720082500_9 = format_adm_semarang_bts_rw_330020220720082500_9.readFeatures(json_adm_semarang_bts_rw_330020220720082500_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_adm_semarang_bts_rw_330020220720082500_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_adm_semarang_bts_rw_330020220720082500_9.addFeatures(features_adm_semarang_bts_rw_330020220720082500_9);
var lyr_adm_semarang_bts_rw_330020220720082500_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_adm_semarang_bts_rw_330020220720082500_9, 
                style: style_adm_semarang_bts_rw_330020220720082500_9,
                popuplayertitle: 'adm_semarang_bts_rw_330020220720082500',
                interactive: true,
                title: '<img src="styles/legend/adm_semarang_bts_rw_330020220720082500_9.png" /> adm_semarang_bts_rw_330020220720082500'
            });

lyr_GoogleSatelliteTerbaru_0.setVisible(true);lyr_JalanDisolve_RW08_1.setVisible(true);lyr_JaringanJalanFiks_2.setVisible(true);lyr_Sungai_3.setVisible(true);lyr_PersebaranUMKM_4.setVisible(true);lyr_Linescopy_5.setVisible(true);lyr_Lines_6.setVisible(true);lyr_Linescopy_7.setVisible(true);lyr_Lines_8.setVisible(true);lyr_adm_semarang_bts_rw_330020220720082500_9.setVisible(true);
var layersList = [lyr_GoogleSatelliteTerbaru_0,lyr_JalanDisolve_RW08_1,lyr_JaringanJalanFiks_2,lyr_Sungai_3,lyr_PersebaranUMKM_4,lyr_Linescopy_5,lyr_Lines_6,lyr_Linescopy_7,lyr_Lines_8,lyr_adm_semarang_bts_rw_330020220720082500_9];
lyr_JalanDisolve_RW08_1.set('fieldAliases', {'Id': 'Id', 'Jenis': 'Jenis', });
lyr_JaringanJalanFiks_2.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Sungai_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'TIPSNG': 'TIPSNG', 'KLSSNG': 'KLSSNG', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'NAMWS': 'NAMWS', 'NAMDAS': 'NAMDAS', 'STATUS': 'STATUS', 'WMAX': 'WMAX', 'DBTMAX': 'DBTMAX', 'SLPRT': 'SLPRT', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_PersebaranUMKM_4.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', });
lyr_Linescopy_5.set('fieldAliases', {'id': 'id', 'kdpumprov': 'kdpumprov', 'wadmkd': 'wadmkd', 'objectid': 'objectid', 'tipadm': 'tipadm', 'kdpumkec': 'kdpumkec', 'remark': 'remark', 'wadmpr': 'wadmpr', 'srs_id': 'srs_id', 'fcode': 'fcode', 'kdpumkab': 'kdpumkab', 'namaobj': 'namaobj', 'luaswh': 'luaswh', 'wadmkc': 'wadmkc', 'metadata': 'metadata', 'kdpumdes': 'kdpumdes', 'wadmkk': 'wadmkk', 'shape': 'shape', 'sumber': 'sumber', 'laman': 'laman', });
lyr_Lines_6.set('fieldAliases', {'id': 'id', 'kdpumprov': 'kdpumprov', 'wadmkd': 'wadmkd', 'objectid': 'objectid', 'tipadm': 'tipadm', 'kdpumkec': 'kdpumkec', 'remark': 'remark', 'wadmpr': 'wadmpr', 'srs_id': 'srs_id', 'fcode': 'fcode', 'kdpumkab': 'kdpumkab', 'namaobj': 'namaobj', 'luaswh': 'luaswh', 'wadmkc': 'wadmkc', 'metadata': 'metadata', 'kdpumdes': 'kdpumdes', 'wadmkk': 'wadmkk', 'shape': 'shape', 'sumber': 'sumber', 'laman': 'laman', });
lyr_Linescopy_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'kdpumprov': 'kdpumprov', 'wadmkd': 'wadmkd', 'objectid': 'objectid', 'tipadm': 'tipadm', 'kdpumkec': 'kdpumkec', 'remark': 'remark', 'wadmpr': 'wadmpr', 'srs_id': 'srs_id', 'fcode': 'fcode', 'kdpumkab': 'kdpumkab', 'namaobj': 'namaobj', 'luaswh': 'luaswh', 'wadmkc': 'wadmkc', 'metadata': 'metadata', 'kdpumdes': 'kdpumdes', 'wadmkk': 'wadmkk', 'shape': 'shape', 'sumber': 'sumber', 'laman': 'laman', });
lyr_Lines_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'kdpumprov': 'kdpumprov', 'wadmkd': 'wadmkd', 'objectid': 'objectid', 'tipadm': 'tipadm', 'kdpumkec': 'kdpumkec', 'remark': 'remark', 'wadmpr': 'wadmpr', 'srs_id': 'srs_id', 'fcode': 'fcode', 'kdpumkab': 'kdpumkab', 'namaobj': 'namaobj', 'luaswh': 'luaswh', 'wadmkc': 'wadmkc', 'metadata': 'metadata', 'kdpumdes': 'kdpumdes', 'wadmkk': 'wadmkk', 'shape': 'shape', 'sumber': 'sumber', 'laman': 'laman', });
lyr_adm_semarang_bts_rw_330020220720082500_9.set('fieldAliases', {'id': 'id', 'kdpumprov': 'kdpumprov', 'wadmkd': 'wadmkd', 'objectid': 'objectid', 'tipadm': 'tipadm', 'kdpumkec': 'kdpumkec', 'remark': 'remark', 'wadmpr': 'wadmpr', 'srs_id': 'srs_id', 'fcode': 'fcode', 'kdpumkab': 'kdpumkab', 'namaobj': 'namaobj', 'luaswh': 'luaswh', 'wadmkc': 'wadmkc', 'metadata': 'metadata', 'kdpumdes': 'kdpumdes', 'wadmkk': 'wadmkk', 'shape': 'shape', 'sumber': 'sumber', 'laman': 'laman', });
lyr_JalanDisolve_RW08_1.set('fieldImages', {'Id': 'Range', 'Jenis': 'TextEdit', });
lyr_JaringanJalanFiks_2.set('fieldImages', {'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Sungai_3.set('fieldImages', {'NAMOBJ': 'TextEdit', 'TIPSNG': 'TextEdit', 'KLSSNG': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'NAMWS': 'TextEdit', 'NAMDAS': 'TextEdit', 'STATUS': 'TextEdit', 'WMAX': 'TextEdit', 'DBTMAX': 'TextEdit', 'SLPRT': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_PersebaranUMKM_4.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', });
lyr_Linescopy_5.set('fieldImages', {'id': 'TextEdit', 'kdpumprov': 'TextEdit', 'wadmkd': 'TextEdit', 'objectid': 'TextEdit', 'tipadm': 'TextEdit', 'kdpumkec': 'TextEdit', 'remark': 'TextEdit', 'wadmpr': 'TextEdit', 'srs_id': 'TextEdit', 'fcode': 'TextEdit', 'kdpumkab': 'TextEdit', 'namaobj': 'TextEdit', 'luaswh': 'TextEdit', 'wadmkc': 'TextEdit', 'metadata': 'TextEdit', 'kdpumdes': 'TextEdit', 'wadmkk': 'TextEdit', 'shape': 'TextEdit', 'sumber': 'TextEdit', 'laman': 'TextEdit', });
lyr_Lines_6.set('fieldImages', {'id': 'TextEdit', 'kdpumprov': 'TextEdit', 'wadmkd': 'TextEdit', 'objectid': 'TextEdit', 'tipadm': 'TextEdit', 'kdpumkec': 'TextEdit', 'remark': 'TextEdit', 'wadmpr': 'TextEdit', 'srs_id': 'TextEdit', 'fcode': 'TextEdit', 'kdpumkab': 'TextEdit', 'namaobj': 'TextEdit', 'luaswh': 'TextEdit', 'wadmkc': 'TextEdit', 'metadata': 'TextEdit', 'kdpumdes': 'TextEdit', 'wadmkk': 'TextEdit', 'shape': 'TextEdit', 'sumber': 'TextEdit', 'laman': 'TextEdit', });
lyr_Linescopy_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'kdpumprov': 'TextEdit', 'wadmkd': 'TextEdit', 'objectid': 'TextEdit', 'tipadm': 'TextEdit', 'kdpumkec': 'TextEdit', 'remark': 'TextEdit', 'wadmpr': 'TextEdit', 'srs_id': 'TextEdit', 'fcode': 'TextEdit', 'kdpumkab': 'TextEdit', 'namaobj': 'TextEdit', 'luaswh': 'TextEdit', 'wadmkc': 'TextEdit', 'metadata': 'TextEdit', 'kdpumdes': 'TextEdit', 'wadmkk': 'TextEdit', 'shape': 'TextEdit', 'sumber': 'TextEdit', 'laman': 'TextEdit', });
lyr_Lines_8.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'kdpumprov': 'TextEdit', 'wadmkd': 'TextEdit', 'objectid': 'TextEdit', 'tipadm': 'TextEdit', 'kdpumkec': 'TextEdit', 'remark': 'TextEdit', 'wadmpr': 'TextEdit', 'srs_id': 'TextEdit', 'fcode': 'TextEdit', 'kdpumkab': 'TextEdit', 'namaobj': 'TextEdit', 'luaswh': 'TextEdit', 'wadmkc': 'TextEdit', 'metadata': 'TextEdit', 'kdpumdes': 'TextEdit', 'wadmkk': 'TextEdit', 'shape': 'TextEdit', 'sumber': 'TextEdit', 'laman': 'TextEdit', });
lyr_adm_semarang_bts_rw_330020220720082500_9.set('fieldImages', {'id': 'TextEdit', 'kdpumprov': 'TextEdit', 'wadmkd': 'TextEdit', 'objectid': 'TextEdit', 'tipadm': 'TextEdit', 'kdpumkec': 'TextEdit', 'remark': 'TextEdit', 'wadmpr': 'TextEdit', 'srs_id': 'TextEdit', 'fcode': 'TextEdit', 'kdpumkab': 'TextEdit', 'namaobj': 'TextEdit', 'luaswh': 'TextEdit', 'wadmkc': 'TextEdit', 'metadata': 'TextEdit', 'kdpumdes': 'TextEdit', 'wadmkk': 'TextEdit', 'shape': 'TextEdit', 'sumber': 'TextEdit', 'laman': 'TextEdit', });
lyr_JalanDisolve_RW08_1.set('fieldLabels', {'Id': 'no label', 'Jenis': 'no label', });
lyr_JaringanJalanFiks_2.set('fieldLabels', {'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Sungai_3.set('fieldLabels', {'NAMOBJ': 'no label', 'TIPSNG': 'no label', 'KLSSNG': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'NAMWS': 'no label', 'NAMDAS': 'no label', 'STATUS': 'no label', 'WMAX': 'no label', 'DBTMAX': 'no label', 'SLPRT': 'no label', 'SHAPE_Leng': 'no label', });
lyr_PersebaranUMKM_4.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', });
lyr_Linescopy_5.set('fieldLabels', {'id': 'no label', 'kdpumprov': 'no label', 'wadmkd': 'no label', 'objectid': 'no label', 'tipadm': 'no label', 'kdpumkec': 'no label', 'remark': 'no label', 'wadmpr': 'no label', 'srs_id': 'no label', 'fcode': 'no label', 'kdpumkab': 'no label', 'namaobj': 'no label', 'luaswh': 'no label', 'wadmkc': 'no label', 'metadata': 'no label', 'kdpumdes': 'no label', 'wadmkk': 'no label', 'shape': 'no label', 'sumber': 'no label', 'laman': 'no label', });
lyr_Lines_6.set('fieldLabels', {'id': 'no label', 'kdpumprov': 'no label', 'wadmkd': 'no label', 'objectid': 'no label', 'tipadm': 'no label', 'kdpumkec': 'no label', 'remark': 'no label', 'wadmpr': 'no label', 'srs_id': 'no label', 'fcode': 'no label', 'kdpumkab': 'no label', 'namaobj': 'no label', 'luaswh': 'no label', 'wadmkc': 'no label', 'metadata': 'no label', 'kdpumdes': 'no label', 'wadmkk': 'no label', 'shape': 'no label', 'sumber': 'no label', 'laman': 'no label', });
lyr_Linescopy_7.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'kdpumprov': 'no label', 'wadmkd': 'no label', 'objectid': 'no label', 'tipadm': 'no label', 'kdpumkec': 'no label', 'remark': 'no label', 'wadmpr': 'no label', 'srs_id': 'no label', 'fcode': 'no label', 'kdpumkab': 'no label', 'namaobj': 'no label', 'luaswh': 'no label', 'wadmkc': 'no label', 'metadata': 'no label', 'kdpumdes': 'no label', 'wadmkk': 'no label', 'shape': 'no label', 'sumber': 'no label', 'laman': 'no label', });
lyr_Lines_8.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'kdpumprov': 'no label', 'wadmkd': 'no label', 'objectid': 'no label', 'tipadm': 'no label', 'kdpumkec': 'no label', 'remark': 'no label', 'wadmpr': 'no label', 'srs_id': 'no label', 'fcode': 'no label', 'kdpumkab': 'no label', 'namaobj': 'no label', 'luaswh': 'no label', 'wadmkc': 'no label', 'metadata': 'no label', 'kdpumdes': 'no label', 'wadmkk': 'no label', 'shape': 'no label', 'sumber': 'no label', 'laman': 'no label', });
lyr_adm_semarang_bts_rw_330020220720082500_9.set('fieldLabels', {'id': 'no label', 'kdpumprov': 'no label', 'wadmkd': 'no label', 'objectid': 'no label', 'tipadm': 'no label', 'kdpumkec': 'no label', 'remark': 'no label', 'wadmpr': 'no label', 'srs_id': 'no label', 'fcode': 'no label', 'kdpumkab': 'no label', 'namaobj': 'no label', 'luaswh': 'no label', 'wadmkc': 'no label', 'metadata': 'no label', 'kdpumdes': 'no label', 'wadmkk': 'no label', 'shape': 'no label', 'sumber': 'no label', 'laman': 'no label', });
lyr_adm_semarang_bts_rw_330020220720082500_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});