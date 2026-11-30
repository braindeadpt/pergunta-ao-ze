/**
 * Representações Markdown para agentes (/.well-known/search + content
 * negotiation). Verifica a formatação das respostas curadas.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  markdownGenerico,
  respostaEmMarkdown,
  resultadosEmMarkdown,
} from "../lib/agentsearch.ts";
import { temPaginaEn } from "../lib/i18n.ts";

test("agentsearch: resposta curada em Markdown tem título, passos, fontes e URL canónico", () => {
  const md = respostaEmMarkdown("cc-renovar", "pt");
  assert.ok(md, "cc-renovar devia ter representação Markdown");
  assert.match(md, /^# /);
  assert.match(md, /1\. /, "passos numerados");
  assert.match(md, /## Fontes oficiais/);
  assert.match(md, /<https:\/\/perguntaaoze\.pt\/p\/cc-renovar>/);
});

test("agentsearch: id desconhecido devolve null", () => {
  assert.equal(respostaEmMarkdown("nao-existe"), null);
});

test("agentsearch: versão EN usa tradução e URL /en/p/", () => {
  const id = temPaginaEn("cc-renovar") ? "cc-renovar" : "pep-pedir";
  assert.ok(temPaginaEn(id), `${id} tem página EN`);
  const md = respostaEmMarkdown(id, "en")!;
  assert.match(md, /<https:\/\/perguntaaoze\.pt\/en\/p\//);
  assert.match(md, /## Official sources/);
});

test("agentsearch: pesquisa devolve Markdown com links para as respostas", () => {
  const md = resultadosEmMarkdown("renovar o cartão de cidadão", "pt");
  assert.match(md, /cc-renovar/);
  assert.match(md, /\]\(https:\/\/perguntaaoze\.pt\/p\//);
});

test("agentsearch: pesquisa sem match indica vazio e aponta o índice", () => {
  const md = resultadosEmMarkdown("receita de arroz doce", "pt");
  assert.match(md, /Sem respostas curadas/);
  assert.match(md, /perguntaaoze\.pt\/p/);
});

test("agentsearch: fallback genérico descreve o site e o endpoint", () => {
  const md = markdownGenerico("/", "pt");
  assert.match(md, /Pergunta ao Zé/);
  assert.match(md, /\.well-known\/search/);
});

test("agentsearch: limite máximo respeitado", () => {
  const md = resultadosEmMarkdown("cartão", "pt", 50);
  const resultados = (md.match(/^## \[/gm) ?? []).length;
  assert.ok(resultados <= 10);
});
