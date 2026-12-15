.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara554 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara554 demo

grafico:
	./bin/ara554 grafico assets/grafico.svg

serve:
	./bin/ara554 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara554 demo > /dev/null
	./bin/ara554 analisar exemplo/farmacia.json > /dev/null
	./bin/ara554 grafico /tmp/ara554-grafico-check.svg
	diff assets/grafico.svg /tmp/ara554-grafico-check.svg

clean:
	rm -rf node_modules dist
