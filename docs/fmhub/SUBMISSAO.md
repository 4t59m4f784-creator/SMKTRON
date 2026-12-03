# SMKTRON no The Firmware Hub

Auditoria em 3 de dezembro de 2026. Candidato inicial ao catálogo SMK-37 Pro com a release oficial 0.3.0-ml1. O manifesto de revisão aguarda comprovação dos direitos dos áudios e a evidência de saída da versão final em hardware.

| Requisito | Resultado |
| --- | --- |
| Categoria, autoria e metadados | SMK-37, Marcus Padrini. O `fmhub.json` descreve a versão em inglês e aponta para o instalador, o simulador e o manual. A branch padrão é a fonte do Hub. |
| Arte | [Captura PLAY](card.png), PNG 240 × 240, 5.082 bytes, do [manual](../../web/manual/images/play-dark.png). Mostra a interface de fita e os controles de performance. |
| Código | GPL-3.0-only para o código derivado. Fontes legíveis no tag `v0.3.0-ml1` (`682a5a8`), com [licença](../../LICENSE), [créditos](../../web/CREDITOS.md) e [avisos de upstream](../../firmware/LICENSING.md). O ZIP público coincide com os 589 arquivos correspondentes no tag. |
| Bancos da ML1 | FLUTE, CHOIR, CELLO e VIOLINS de Bernie Kornowicz (Taijiguy), conforme créditos e configuração de build. VIOLINS é atribuído ao MkII Violins do Leisureland. O build seleciona `smktron_strings_tapes.h` via `SMKTRON_STRINGS`. São gravações compactadas em arrays C; um pacote pode carregá-las sem ter arquivos WAV. O preset JSON de fábrica registra parâmetros e configuração inicial. |
| Direitos de amostras | Pendente. A declaração pública de 2021 autoriza uso e exclui software comercial com fins lucrativos. Ela não explicita redistribuição das versões transformadas em fonte, firmware e WASM, nem cópias ou hospedagem pelo Hub. A árvore também carrega a variante `mel_tapes.h` e snapshots experimentais. Atestar `sounds` exige cobrir todas as amostras relevantes do repositório e do pacote. |
| Arte herdada e fontes | `mel_sprites.h` e as ilustrações do FMEL-1 têm termos próprios de Javi. A documentação registra permissão para uso upstream, com escopo downstream ainda a confirmar. A imagem PLAY usa o renderizador próprio. Terminus e DejaVu têm avisos próprios. Os avisos também registram os componentes do SDK JieLi sob Apache-2.0. |
| Distribuição e loader | [Release v0.3.0-ml1](https://github.com/4t59m4f784-creator/SMKTRON/releases/tag/v0.3.0-ml1). Um `.fwsc` Pro de 651.266 bytes, SHA-256 e CRC verificados e entrada `ota.bin` de 7.150 bytes. O instalador oficial recebe o V016 Pro do usuário e também aceita versões SMKTRON reconhecidas. As fitas estão embutidas. |
| Identidade | `SMK-37 Pro_463` lida do pacote. A fonte indica VID/PID `1209:0001` no app e `1209:0002` no loader. O número lido via SysEx é distinto desses IDs de USB. O verificador público de colisão do Hub aceita apenas nomes `FM-1_`. |
| Flash e modelos | O app e o loader do build SMK aceitam `0xEB6014` e `0x856014` e recusam `0xB36014` no código. Suporte declarado só para Pro. `Elite_463` tem build experimental, sem instalação e retorno validados em Elite físico. MKE-P37 fica fora. |
| Teste físico | A ML1 Pro publicada tem os mesmos bytes do pacote aprovado em hardware, com validação de MIDI e performance. A documentação mapeia retorno a V016 e alternativa MM1h, mas falta um log do ciclo físico com origem e destino identificados para preencher o formulário. |
| VIBE FM e vídeo | Nenhum alvo nativo VIBE, integração de SDK ou pacote de release VIBE identificado no tag. O WASM do simulador web é próprio. Não foi localizado um vídeo oficial verificável de SMKTRON, campo opcional. |
| Verificação por e-mail | Pendente. Aguardar o código da submissão específica. |

## Direitos e links públicos

- [Declaração de Taijiguy](https://www.kvraudio.com/forum/viewtopic.php?t=561309), [página arquivada do Leisureland](https://web.archive.org/web/20250613060856/http://www.leisureland.us/mellotron.htm) e [créditos do FMEL-1](https://github.com/AntonioAltea/fmel-1/blob/main/LICENSING.md). A procedência do MkII Violins tem registro no projeto, sem comparação binária independente com o arquivo original.
- [Site](https://4t59m4f784-creator.github.io/SMKTRON/), [instalador Pro](https://4t59m4f784-creator.github.io/SMKTRON/install/), [simulador](https://4t59m4f784-creator.github.io/SMKTRON/simulator.html) e [manual](https://4t59m4f784-creator.github.io/SMKTRON/manual/). O manual inclui a seção de MIDI. O simulador é o link `play`.
- [Formulário](https://thefirmwarehub.com/submit/), [especificação do manifesto](https://thefirmwarehub.com/fmhub.md), [validador](https://thefirmwarehub.com/kb/#fmhub) e [catálogo SMK-37](https://thefirmwarehub.com/smk37/). O SMK-37 usa o instalador do criador; o `FM-1_`, o teste com stock V15 e o alerta de flash `0xB36014` são do fluxo FM-1.

Confirme por escrito a autorização para o banco ML1, as variantes presentes no repositório e os formatos efetivamente distribuídos. Inclua transformação, redistribuição das gravações em firmware, fonte e WASM e, se aplicável, o direito de o Hub manter cópias. Confirme separadamente o uso downstream da arte de Javi. A declaração pública conhecida sobre as fitas não é GPL, Creative Commons ou domínio público. Pergunte a Sven se uma ficha com link externo e sem espelhamento é aceitável sob os termos confirmados. Essa ficha por si só não resolve os direitos da distribuição feita pelo projeto.

O campo `sounds` está deliberadamente pendente no manifesto. Após confirmação, use a forma `licensed: <source>, <verified licence or permission>` em inglês e com até 300 caracteres. Exemplo **condicional**, somente se a confirmação escrita cobrir este escopo e a relação de bancos estiver completa:

> licensed: Bernie Kornowicz (Taijiguy), Leisureland Mellotron tapes, including MkII Violins. Noncommercial redistribution of the adapted tapes in source, firmware and web simulator by permission.

Ajuste o texto ao que for autorizado de fato e deixe o checkbox de direitos desmarcado até essa etapa.

## Formulário em inglês

| Field | Value |
| --- | --- |
| For which device? | SMK-37 |
| Repository | https://github.com/4t59m4f784-creator/SMKTRON |
| Name of the firmware | SMKTRON |
| Your name, as it should appear | Marcus Padrini |
| Your address | Use the email address Marcus chooses for confirmation. |
| Real-device test | Check after documenting the origin, the exact ML1 package and the return path on the Pro. |
| Rights | Check only after the permissions are documented and `sounds` is completed. |
| Which device?, What it is, Which VIBE features, VIBE Box Challenge | Hidden for SMK-37. |

**How you tested it.** Texto para finalizar com base na origem e no destino realmente testados.

> On an M-VAVE SMK-37 Pro [hardware revision / JEDEC ID if known], I installed the published SMKTRON 0.3.0-ml1 package from [tested starting firmware] through [actual installer] and verified SMK-37 Pro_463. I played all four tapes and tested USB/TRS MIDI, pad channel layers, sustain and pitch bend. I then returned to [tested destination and version] via [actual return path].

**Anything Sven should know**

> SMKTRON grew out of Antonio Altea's FMEL-1 and M. Geisler's SMK-37 port. Thank you, Sven, for Dinghy and for OberVave, whose reverb implementation we adapted from Jon Dattorro's design. The platform also builds on Leo Kuroshita's Felucca and isod89's SLOOP. My focus was adapting the tape instrument for live playing on the SMK-37 Pro. Bernie Kornowicz (Taijiguy) recorded the tapes. Their terms are separate from our GPL-3.0-only code and are documented in the repository credits. Please use our Pro installer for the card and let me know whether an external-link listing without mirroring is appropriate under the confirmed sample terms.

## Concluir

1. Confirme direitos e documente o ciclo físico da ML1 no Pro, incluindo a saída da versão. O instalador experimental Elite fica fora do catálogo até teste físico com instalação e retorno.
2. Após aprovação, confira os gatilhos atuais e integre os arquivos na branch padrão. Com o diff atual, `release-smktron.yml` só recebe pushes para `main` com alteração de `RELEASE.json` ou do próprio YAML. `pages.yml` observa `web/**` e seu YAML. Importação, captura de telas e instalador SMKSTAGE têm gatilhos por caminho que não coincidem com `fmhub.json` ou `docs/fmhub/**`. Não combine o commit com esses caminhos. Rode o [validador do manifesto](https://thefirmwarehub.com/kb/#fmhub) depois da integração.
3. Com autorização para enviar, abra o formulário, selecione SMK-37 e use os campos acima, preenchidos com os dados confirmados. Abra o link de confirmação enviado pelo Hub. Adicione o código recebido à raiz de `fmhub.json` como `verify` na branch padrão em commit isolado. Preserve o link privado da página de status.
4. Use **Check again** e acompanhe a resposta. Confira o destino do botão Install, o modelo Pro, a imagem, o simulador e a versão no catálogo de teste. O reenvio para o mesmo repositório atualiza o cadastro. Após listagem, o código pode ser removido.
