FROM node:latest
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD true
COPY . /app/
RUN groupadd pptruser && useradd -m -g pptruser pptruser \
    && chown -R pptruser:pptruser /home/pptruser \
    && chown -R pptruser:pptruser /app
RUN apt update -y
RUN apt install chromium -y
RUN ln -s /usr/bin/chromium /usr/local/bin/chromium #local testing support for MacOS
USER pptruser
WORKDIR /app
RUN npm i
CMD /app/entrypoint.sh 
