/* Vozes das ligações (fala inventada).
   padraoF e padraoM tocam em todas as ligações de personagens femininas e masculinas, até haver uma voz própria por ligação.
   Para uma voz própria, acrescente '<caso>_<ligação>': 'assets/voz/<caso>_<ligação>.mp3' (por exemplo 'c1_r_c'). */
window.VOZ=window.VOZ||{};
VOZ.padraoF='assets/voz/padrao_f.mp3';
VOZ.padraoM='assets/voz/padrao_m.mp3';

/* vozes próprias, uma por ligação (e versão _a, com "delegada") */
VOZ.c0_r_m='assets/voz/c0_r_m.mp3?v=2';VOZ.c0_r_m_a='assets/voz/c0_r_m_a.mp3?v=2';VOZ.c1_r_c='assets/voz/c1_r_c.mp3?v=3';VOZ.c1_r_c_a='assets/voz/c1_r_c_a.mp3?v=3';VOZ.c1_r_e='assets/voz/c1_r_e.mp3';VOZ.c1_r_v='assets/voz/c1_r_v.mp3';VOZ.c1_r_v_a='assets/voz/c1_r_v_a.mp3';VOZ.c2_r_b='assets/voz/c2_r_b.mp3?v=3';VOZ.c2_r_k='assets/voz/c2_r_k.mp3';VOZ.c2_r_k_a='assets/voz/c2_r_k_a.mp3';VOZ.c2_r_m='assets/voz/c2_r_m.mp3';VOZ.c2_r_m_a='assets/voz/c2_r_m_a.mp3';VOZ.c3_r_a='assets/voz/c3_r_a.mp3?v=2';VOZ.c3_r_a_a='assets/voz/c3_r_a_a.mp3?v=2';VOZ.c3_r_h='assets/voz/c3_r_h.mp3';VOZ.c3_r_h_a='assets/voz/c3_r_h_a.mp3';VOZ.c3_r_s='assets/voz/c3_r_s.mp3';VOZ.c4_r_b='assets/voz/c4_r_b.mp3';VOZ.c4_r_b_a='assets/voz/c4_r_b_a.mp3';VOZ.c4_r_h='assets/voz/c4_r_h.mp3';VOZ.c4_r_h_a='assets/voz/c4_r_h_a.mp3';VOZ.c4_r_i='assets/voz/c4_r_i.mp3';VOZ.c5_r_a='assets/voz/c5_r_a.mp3?v=2';VOZ.c5_r_a_a='assets/voz/c5_r_a_a.mp3?v=2';VOZ.c5_r_l='assets/voz/c5_r_l.mp3';VOZ.c5_r_l_a='assets/voz/c5_r_l_a.mp3';VOZ.c6_r_iracema='assets/voz/c6_r_iracema.mp3?v=2';VOZ.c6_r_iracema_a='assets/voz/c6_r_iracema_a.mp3?v=2';VOZ.c6_r_perita='assets/voz/c6_r_perita.mp3';VOZ.c6_r_perita_a='assets/voz/c6_r_perita_a.mp3';VOZ.e1_r_b='assets/voz/e1_r_b.mp3?v=3';VOZ.e1_r_b_a='assets/voz/e1_r_b_a.mp3?v=3';VOZ.e1_r_t_a='assets/voz/e1_r_t_a.mp3?v=2';VOZ.e1_r_t='assets/voz/e1_r_t.mp3?v=2';VOZ.e1_r_v='assets/voz/e1_r_v.mp3';VOZ.e1_r_v_a='assets/voz/e1_r_v_a.mp3';

/* Arquivo Reservado 02 */
VOZ.e2_r_c='assets/voz/e2_r_c.mp3';VOZ.e2_r_c_a='assets/voz/e2_r_c_a.mp3';VOZ.e2_r_d='assets/voz/e2_r_d.mp3?v=3';VOZ.e2_r_d_a='assets/voz/e2_r_d_a.mp3?v=3';VOZ.e2_r_r='assets/voz/e2_r_r.mp3';VOZ.e2_r_r_a='assets/voz/e2_r_r_a.mp3';

/* Arquivo Reservado 03 */
VOZ.e3_r_z='assets/voz/e3_r_z.mp3?v=2';VOZ.e3_r_z_a='assets/voz/e3_r_z_a.mp3?v=2';VOZ.e3_r_v='assets/voz/e3_r_v.mp3';VOZ.e3_r_v_a='assets/voz/e3_r_v_a.mp3';VOZ.e3_r_r='assets/voz/e3_r_r.mp3?v=3';VOZ.e3_r_r_a='assets/voz/e3_r_r_a.mp3?v=3';

/* Arquivo Reservado 04 */
VOZ.e4_r_b='assets/voz/e4_r_b.mp3?v=2';VOZ.e4_r_b_a='assets/voz/e4_r_b_a.mp3?v=2';VOZ.e4_r_c='assets/voz/e4_r_c.mp3?v=2';VOZ.e4_r_c_a='assets/voz/e4_r_c_a.mp3?v=2';VOZ.e4_r_t='assets/voz/e4_r_t.mp3?v=2';VOZ.e4_r_t_a='assets/voz/e4_r_t_a.mp3?v=2';
/* Arquivo Reservado 05 (A Noite do Farol Branco): ligações de lembrança e da chefe. O epílogo (e5_epi_voz) já vai dentro de assets/v/e5_epi.mp4 e e5_epi_a.mp4, a fala começa aos 4,0 s. O rádio do farol (e5_radio.mp3) toca pelo tocador da prova. */
VOZ.e5_r_i='assets/voz/e5_r_i.mp3?v=2';VOZ.e5_r_i_a='assets/voz/e5_r_i_a.mp3?v=2';VOZ.e5_r_g='assets/voz/e5_r_g.mp3?v=2';VOZ.e5_r_g_a='assets/voz/e5_r_g_a.mp3?v=2';VOZ.e5_r_w='assets/voz/e5_r_w.mp3?v=2';VOZ.e5_r_w_a='assets/voz/e5_r_w_a.mp3?v=2';VOZ.e5_r_regina='assets/voz/e5_r_regina.mp3?v=2';VOZ.e5_r_regina_a='assets/voz/e5_r_regina_a.mp3?v=2';
VOZ.c7_r_ro='assets/voz/c7_r_ro.mp3';VOZ.c7_r_ro_a='assets/voz/c7_r_ro_a.mp3';VOZ.c7_r_lurdes='assets/voz/c7_r_lurdes.mp3?v=2';VOZ.c7_r_lurdes_a='assets/voz/c7_r_lurdes_a.mp3?v=2';
VOZ.c8_r_fatima='assets/voz/c8_r_fatima.mp3';VOZ.c8_r_fatima_a='assets/voz/c8_r_fatima_a.mp3';VOZ.c8_r_yasmin='assets/voz/c8_r_yasmin.mp3';VOZ.c8_r_yasmin_a='assets/voz/c8_r_yasmin_a.mp3';
VOZ.c9_r_vera='assets/voz/c9_r_vera.mp3';VOZ.c9_r_vera_a='assets/voz/c9_r_vera_a.mp3';VOZ.c9_r_sabrina='assets/voz/c9_r_sabrina.mp3';VOZ.c9_r_sabrina_a='assets/voz/c9_r_sabrina_a.mp3';VOZ.c9_r_leandro='assets/voz/c9_r_leandro.mp3';VOZ.c9_r_leandro_a='assets/voz/c9_r_leandro_a.mp3';
